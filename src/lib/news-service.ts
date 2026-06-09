import { XMLParser } from "fast-xml-parser";
import { createServerFn } from "@tanstack/react-start";
import type { KVNamespace } from "@cloudflare/workers-types";
import { env as cfEnv } from "cloudflare:workers";

async function fetchOpenGraphImage(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { 
      headers: { 'User-Agent': 'Mozilla/5.0' }, 
      signal: AbortSignal.timeout(2000) 
    });
    const html = await res.text();
    const match = html.match(/<meta[^>]*property="og:image"[^>]*content="([^"]+)"/i);
    return match ? match[1] : null;
  } catch (e) {
    return null;
  }
}

export type NewsArticle = {
  id: string;
  headline: string;
  source: string;
  image: string;
  content: string;
  url: string;
  pubDateUnix: number;
};

async function fetchFeed(url: string, sourceName: string): Promise<NewsArticle[]> {
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        "Accept": "application/rss+xml, application/xml, text/xml, */*"
      },
    });
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const text = await res.text();

    const parser = new XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: "@_",
    });
    const jsonObj = parser.parse(text);

    interface RssItem {
      title?: string;
      link?: string;
      pubDate?: string | string[];
      description?: string;
      enclosure?: { "@_url"?: string };
      "media:thumbnail"?: { "@_url"?: string };
      "media:content"?: { "@_url"?: string; "@_width"?: string } | Array<{ "@_url"?: string; "@_width"?: string }>;
    }

    let items = jsonObj?.rss?.channel?.item || [];
    if (!Array.isArray(items)) {
      items = [items];
    }

    const parsed = items.map((item: RssItem, index: number) => {
      let pubStr = typeof item.pubDate === 'string' ? item.pubDate : (Array.isArray(item.pubDate) ? item.pubDate[0] : "");
      if (pubStr && pubStr.includes('BST')) {
         pubStr = pubStr.replace('BST', '+0100');
      } else if (pubStr && pubStr.includes('EST')) {
         pubStr = pubStr.replace('EST', '-0500');
      } else if (pubStr && pubStr.includes('EDT')) {
         pubStr = pubStr.replace('EDT', '-0400');
      }

      let pubDateUnix = pubStr ? new Date(pubStr).getTime() : Date.now();
      if (!pubDateUnix || isNaN(pubDateUnix)) {
        pubDateUnix = Date.now();
      }
      
      const content = typeof item.description === 'string' ? item.description.replace(/<[^>]+>/g, '') : '';
      const rawDesc = typeof item.description === 'string' ? item.description : '';

      let imageUrl = null;
      
      if (item.enclosure && item.enclosure["@_url"]) {
        imageUrl = item.enclosure["@_url"];
      } else if (item["media:thumbnail"] && item["media:thumbnail"]["@_url"]) {
        imageUrl = item["media:thumbnail"]["@_url"];
      } else if (item["media:content"]) {
        const mediaArr = Array.isArray(item["media:content"]) ? item["media:content"] : [item["media:content"]];
        let bestMedia = mediaArr[0];
        for (const m of mediaArr) {
          if (m['@_width'] && parseInt(m['@_width']) > (parseInt(bestMedia['@_width'] ?? '') || 0)) {
            bestMedia = m;
          }
        }
        if (bestMedia && bestMedia['@_url']) {
          imageUrl = bestMedia['@_url'];
        }
      }
      
      if (!imageUrl) {
        const imgMatch = rawDesc.match(/<img[^>]+src="([^">]+)"/i);
        if (imgMatch) {
          imageUrl = imgMatch[1];
        }
      }

      const pubDate = new Date(pubDateUnix);
      
      const blacklist = /\b(cricket|formula 1|f1|motogp|tennis|golf|rugby|nfl|nba|baseball|hockey|darts|snooker|athletics|cycling|boxing|ufc|mma|horse racing|racing)\b/i;
      const bettingBlacklist = /\b(bet|betting|sportsbook|gambling|odds|wager|wagering|bookmaker|bookmakers|bookie|bookies|parlay|spread|moneyline|prop bet|over\/under|kalshi|draftkings|fanduel|bet365|betmgm|caesars sportsbook|predict|predicts|predicting|prediction|predictions|forecast|forecasts|simulation|simulations|projected winner|projected results|picked every game|picked every winner|tournament prediction|supercomputer predicts|simulated tournament|odds projection|title prediction|winner prediction)\b/i;
      const whitelist = /\b(football|soccer|fifa|world cup|uefa|champions league|premier league|la liga|serie a|bundesliga|ligue 1|transfer|manager|club|national team|qualifiers?|cup|league)\b/i;

      const searchStr = (item.title + " " + content + " " + (item.link || "")).toLowerCase();
      
      if (blacklist.test(searchStr)) return null;
      
      const isIdiom = searchStr.includes("defied the odds") || 
                      searchStr.includes("defy the odds") || 
                      searchStr.includes("against all odds") || 
                      searchStr.includes("against the odds");
                      
      if (bettingBlacklist.test(searchStr) && !isIdiom) return null;
      
      if (!whitelist.test(searchStr)) return null;
      
      let category = "Club Football";
      if (/\b(world cup|wc 2026|fifa world cup|host|qualifier|stadium)\b/i.test(searchStr)) {
        category = "World Cup";
      } else if (/\b(national team|fifa ranking|friendly|friendlies|nations league|copa america|euros|afcon|asian cup|concacaf|england|brazil|argentina|france|germany|spain|portugal|italy|netherlands)\b/i.test(searchStr)) {
        category = "International";
      } else if (/\b(transfer|signing|loan|contract|bid|release clause|market)\b/i.test(searchStr)) {
        category = "Transfers";
      }

      if (!imageUrl) {
        imageUrl = `placeholder:${category}`;
      }

      // Upscale BBC Sport images from 240px to 976px (high quality)
      if (sourceName === "BBC Sport" && imageUrl.includes("/240/")) {
        imageUrl = imageUrl.replace("/240/", "/976/");
      }

      return {
        id: btoa(item.link || index.toString()).replace(/=/g, ''),
        headline: item.title || "No Title",
        source: sourceName,
        pubDateUnix: pubDateUnix,
        image: imageUrl,
        content: content,
        url: item.link || "#",
        link: item.link || "#"
      };
    }).filter((a: unknown): a is NewsArticle => a !== null);

    return parsed;
  } catch (error) {
    console.error(`Error fetching feed from ${sourceName}:`, error);
    return [];
  }
}

function getKv(): KVNamespace | null {
  try {
    const env = cfEnv as { WC_CACHE?: KVNamespace };
    return env.WC_CACHE ?? null;
  } catch {
    return null;
  }
}

export const getLiveNews = createServerFn({ method: "GET" })
  .handler(async () => {
    const kv = getKv();
    if (kv) {
      try {
        const cached = await kv.get('news-cache', 'json');
        if (cached) return cached as NewsArticle[];
      } catch (e) {
        console.warn("Failed to read from KV cache", e);
      }
    }

    try {
      const results = await Promise.allSettled([
        fetchFeed("https://www.espn.com/espn/rss/soccer/news", "ESPN FC"),
        fetchFeed("https://feeds.bbci.co.uk/sport/football/rss.xml", "BBC Sport"),
        fetchFeed("https://sports.yahoo.com/soccer/rss/", "Yahoo Sports"),
        fetchFeed("https://www.theguardian.com/football/rss", "The Guardian"),
        fetchFeed("https://www.cbssports.com/rss/headlines/soccer/", "CBS Sports"),
      ]);

      const allArticles = results.flatMap(res => res.status === 'fulfilled' ? res.value : []);

      const uniqueMap = new Map<string, NewsArticle>();
      allArticles.forEach(a => {
        uniqueMap.set(a.url, a);
      });

      const dedupedArticles = Array.from(uniqueMap.values());
      dedupedArticles.sort((a, b) => b.pubDateUnix - a.pubDateUnix);
      
      let ogFetched = 0;
      const ogPromises = [];
      
      for (const article of dedupedArticles) {
        if (article.image.startsWith('placeholder:') && ogFetched < 15) {
          ogFetched++;
          ogPromises.push(
            fetchOpenGraphImage(article.url).then(ogUrl => {
              if (ogUrl) {
                article.image = ogUrl;
              }
            })
          );
        }
      }
      
      if (ogPromises.length > 0) {
        await Promise.allSettled(ogPromises);
      }

      if (kv) {
        try {
          await kv.put('news-cache', JSON.stringify(dedupedArticles), { expirationTtl: 900 });
        } catch (e) {
          console.warn("Failed to write KV cache", e);
        }
      }

      return dedupedArticles;
    } catch (error) {
      console.error("Failed to fetch live news", error);
      return [];
    }
  });

export const getNewsArticle = createServerFn({ method: "GET" })
  .inputValidator((d: { articleId: string }) => ({ articleId: d.articleId }))
  .handler(async ({ data }) => {
    // Dedicated KV lookup proxy for fetching a single article
    // We leverage getLiveNews() which already checks KV and acts as a single source of truth
    const articles = await getLiveNews();
    
    const article = articles.find((a: NewsArticle) => a.id === data.articleId);
    if (!article) return null;
    
    const otherArticles = articles.filter((a: NewsArticle) => a.id !== data.articleId);
    const differentSource = otherArticles.filter((a: NewsArticle) => a.source !== article.source);
    const sameSource = otherArticles.filter((a: NewsArticle) => a.source === article.source);
    const relatedArticles = [...differentSource, ...sameSource].slice(0, 4);
    
    return { article, relatedArticles };
  });

