import { XMLParser } from "fast-xml-parser";
import { formatDistanceToNow } from "date-fns";
import { createServerFn } from "@tanstack/react-start";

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
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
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

    let items = jsonObj?.rss?.channel?.item;
    if (!items) return [];
    if (!Array.isArray(items)) items = [items];

    return items.map((item: any, index: number) => {
      // Find image
      let imageUrl = "/images/historic/wc_2022.webp"; // Fallback placeholder
      
      // Check standard enclosure
      if (item.enclosure && item.enclosure["@_url"]) {
        imageUrl = item.enclosure["@_url"];
      } 
      // Check media:content
      else if (item["media:content"] && item["media:content"]["@_url"]) {
        imageUrl = item["media:content"]["@_url"];
      } 
      // Check media:thumbnail
      else if (item["media:thumbnail"] && item["media:thumbnail"]["@_url"]) {
        imageUrl = item["media:thumbnail"]["@_url"];
      }

      // Format description: removing basic HTML tags if any
      const rawDesc = typeof item.description === 'string' ? item.description : "";
      const content = rawDesc.replace(/<[^>]*>?/gm, '').trim();

      const pubDate = new Date(item.pubDate || Date.now());

      return {
        id: `${sourceName}-${index}-${pubDate.getTime()}`,
        headline: item.title || "No Title",
        source: sourceName,
        time: formatDistanceToNow(pubDate, { addSuffix: true }),
        pubDateUnix: pubDate.getTime(),
        image: imageUrl,
        content: content,
        url: item.link || "#",
      };
    });
  } catch (err) {
    console.error(`Failed to fetch ${sourceName}:`, err);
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

    // Fetch both feeds in parallel
    const [bbcNews, espnNews] = await Promise.all([
      fetchFeed("https://feeds.bbci.co.uk/sport/football/rss.xml", "BBC Sport"),
      fetchFeed("https://www.espn.com/espn/rss/soccer/news", "ESPN FC"),
    ]);

    const allNews = [...bbcNews, ...espnNews];

    // Sort by date newest first
    allNews.sort((a, b) => b.pubDateUnix - a.pubDateUnix);

    // Deduplication
    const deduped: NewsArticle[] = [];
    for (const article of allNews) {
      const isDuplicate = deduped.some((existing) => isSimilar(article.headline, existing.headline));
      if (!isDuplicate) {
        deduped.push(article);
      }
    }

    // Update cache
    cache = {
      timestamp: now,
      articles: deduped,
    };

    return deduped;
  });
