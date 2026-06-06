import { XMLParser } from "fast-xml-parser";
import { formatDistanceToNow } from "date-fns";
import { createServerFn } from "@tanstack/react-start";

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
  time: string;
  image: string;
  content: string;
  url: string;
  pubDateUnix: number;
};

// Simple Jaccard similarity for deduplication
function getWords(text: string): Set<string> {
  const normalized = text.toLowerCase().replace(/[^\w\s]/g, "");
  const words = normalized.split(/\s+/).filter(w => w.length > 2);
  return new Set(words);
}

function isSimilar(s1: string, s2: string): boolean {
  const w1 = getWords(s1);
  const w2 = getWords(s2);
  let intersection = 0;
  for (const word of w1) {
    if (w2.has(word)) intersection++;
  }
  const union = w1.size + w2.size - intersection;
  if (union === 0) return false;
  return intersection / union > 0.45; // 45% word overlap threshold
}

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

    let items = jsonObj?.rss?.channel?.item || [];
    if (!Array.isArray(items)) {
      items = [items];
    }

    const parsed = items.map((item: any, index: number) => {
      let pubStr = typeof item.pubDate === 'string' ? item.pubDate : (Array.isArray(item.pubDate) ? item.pubDate[0] : "");
      if (pubStr && pubStr.includes('BST')) {
         pubStr = pubStr.replace('BST', '+0100');
      } else if (pubStr && pubStr.includes('EST')) {
         pubStr = pubStr.replace('EST', '-0500');
      } else if (pubStr && pubStr.includes('EDT')) {
         pubStr = pubStr.replace('EDT', '-0400');
      }

      const pubDateUnix = pubStr ? new Date(pubStr).getTime() : 0;
      if (!pubDateUnix || isNaN(pubDateUnix)) {
        return null;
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
          if (m['@_width'] && parseInt(m['@_width']) > (parseInt(bestMedia['@_width']) || 0)) {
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
        id: Buffer.from(item.link || index.toString()).toString('base64').replace(/=/g, ''),
        headline: item.title || "No Title",
        source: sourceName,
        time: formatDistanceToNow(pubDate, { addSuffix: true }),
        pubDateUnix: pubDateUnix,
        image: imageUrl,
        content: content,
        url: item.link || "#",
        link: item.link || "#"
      };
    }).filter((a: any): a is NewsArticle => a !== null);

    return parsed;
  } catch (error) {
    console.error(`Error fetching feed from ${sourceName}:`, error);
    return [];
  }
}

// In-memory cache for the server function
let cache: { timestamp: number; articles: NewsArticle[] } | null = null;
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

export const getLiveNews = createServerFn({ method: "GET" })
  .handler(async () => {
    const now = Date.now();
    if (cache && now - cache.timestamp < CACHE_TTL_MS) {
      return cache.articles;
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

      cache = {
        timestamp: now,
        articles: dedupedArticles,
      };

      return dedupedArticles;
    } catch (error) {
      console.error("Failed to fetch live news", error);
      return [];
    }
  });

