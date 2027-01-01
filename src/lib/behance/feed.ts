export type BehanceFeedItem = {
  id: string;
  title: string;
  galleryUrl: string;
  embedUrl: string;
  coverUrl?: string;
  summary: string;
  publishedAt?: string;
};

const FEED_URL = "https://www.behance.net/feeds/user?username=samarthsaluja1";
const CACHE_MS = 10 * 60 * 1000;

let cache: { at: number; items: BehanceFeedItem[] } | null = null;

export async function readBehanceFeed(force = false) {
  if (!force && cache && Date.now() - cache.at < CACHE_MS) return cache.items;
  const response = await fetch(FEED_URL, {
    headers: { Accept: "application/rss+xml, application/xml, text/xml" },
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(`Behance feed failed (${response.status})`);
  }
  const xml = await response.text();
  const items = await Promise.all(parseFeed(xml).map(resolveTitle));
  cache = { at: Date.now(), items };
  return items;
}

function parseFeed(xml: string): BehanceFeedItem[] {
  const blocks = xml.split("<item>").slice(1);
  return blocks.flatMap((block) => {
    const title = decode(cdata(block, "title"));
    const galleryUrl = decode(cdata(block, "link"));
    const description = decode(cdata(block, "description"));
    const date = decode(cdata(block, "pubDate"));
    const id = galleryUrl.match(/gallery\/(\d+)/)?.[1];
    if (!id || !title || !galleryUrl) return [];
    const coverUrl = description.match(/src=['"](https:\/\/mir-s3-cdn-cf\.behance\.net\/[^'"]+)['"]/)?.[1];
    const summary = description
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, " ")
      .trim();
    return [
      {
        id,
        title,
        galleryUrl,
        embedUrl: `https://www.behance.net/embed/project/${id}?ilo0=1`,
        coverUrl,
        summary,
        publishedAt: date ? new Date(date).toISOString() : undefined,
      },
    ];
  });
}

async function resolveTitle(item: BehanceFeedItem): Promise<BehanceFeedItem> {
  if (!item.title.includes("?")) return item;
  try {
    const response = await fetch(item.embedUrl, {
      headers: { "User-Agent": "Mozilla/5.0" },
      cache: "no-store",
    });
    if (!response.ok) return item;
    const html = await response.text();
    const title = html.match(/<title[^>]*>(.*?)<\/title>/i)?.[1]?.replace(/\s*::\s*Behance\s*$/i, "").trim();
    return title ? { ...item, title: decode(title) } : item;
  } catch {
    return item;
  }
}

function cdata(block: string, tag: string) {
  const match = block.match(new RegExp(`<${tag}><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`));
  return match?.[1]?.trim() ?? "";
}

function decode(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

export function slugFromBehance(item: BehanceFeedItem) {
  const ascii = item.title
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return ascii || `behance-${item.id}`;
}
