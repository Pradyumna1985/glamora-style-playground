/**
 * All outbound shopping and inspiration URLs live here.
 * Search URL comments document the public URL pattern used by each destination.
 * Add a partner's approved affiliate parameter in affiliateTags when applicable.
 */
import { brand } from "./brand";

export type StoreId =
  | "myntra" | "ajio" | "amazon" | "flipkart" | "meesho" | "tatacliq"
  | "nykaa" | "nykaaFashion" | "purplle" | "sephora" | "hm" | "zara"
  | "asos" | "tanishq" | "caratLane" | "giva" | "pinterest";

type StoreLinkConfig = {
  home: string;
  search: (query: string) => string;
};

// Keep empty until real, approved affiliate IDs are supplied. Each partner can
// use its own query parameter name (for example, Amazon's `tag`).
export const affiliateTags: Partial<Record<StoreId, { parameter: string; value: string }>> = {};

const config: Record<StoreId, StoreLinkConfig> = {
  // Myntra product search path: /<encoded query>
  myntra: { home: "https://www.myntra.com/", search: (q) => `https://www.myntra.com/${encodeURIComponent(q).replaceAll("%20", "-")}` },
  // AJIO search query parameter: ?text=<query>
  ajio: { home: "https://www.ajio.com/", search: (q) => `https://www.ajio.com/search/?text=${encodeURIComponent(q)}` },
  // Amazon India keyword search: /s?k=<query>
  amazon: { home: "https://www.amazon.in/", search: (q) => `https://www.amazon.in/s?k=${encodeURIComponent(q)}` },
  // Flipkart search query parameter: ?q=<query>
  flipkart: { home: "https://www.flipkart.com/", search: (q) => `https://www.flipkart.com/search?q=${encodeURIComponent(q)}` },
  // Meesho search query parameter: /search?q=<query>
  meesho: { home: "https://www.meesho.com/", search: (q) => `https://www.meesho.com/search?q=${encodeURIComponent(q)}` },
  // Tata CLiQ search path: /search/?searchCategory=all&text=<query>
  tatacliq: { home: "https://www.tatacliq.com/", search: (q) => `https://www.tatacliq.com/search/?searchCategory=all&text=${encodeURIComponent(q)}` },
  // Nykaa beauty search query parameter: ?q=<query>
  nykaa: { home: "https://www.nykaa.com/", search: (q) => `https://www.nykaa.com/search/result/?q=${encodeURIComponent(q)}` },
  // Nykaa Fashion search query parameter: ?q=<query>
  nykaaFashion: { home: "https://www.nykaafashion.com/", search: (q) => `https://www.nykaafashion.com/search?q=${encodeURIComponent(q)}` },
  // Purplle search query parameter: ?q=<query>
  purplle: { home: "https://www.purplle.com/", search: (q) => `https://www.purplle.com/search?q=${encodeURIComponent(q)}` },
  // Sephora search query parameter: ?q=<query>
  sephora: { home: "https://www.sephora.com/", search: (q) => `https://www.sephora.com/search?keyword=${encodeURIComponent(q)}` },
  // H&M search supports a text query: /search?q=<query>
  hm: { home: "https://www2.hm.com/en_in/index.html", search: (q) => `https://www2.hm.com/en_in/search-results.html?q=${encodeURIComponent(q)}` },
  // Zara search page accepts a searchTerm query parameter.
  zara: { home: "https://www.zara.com/in/", search: (q) => `https://www.zara.com/in/en/search?searchTerm=${encodeURIComponent(q)}` },
  // ASOS search query parameter: ?q=<query>
  asos: { home: "https://www.asos.com/", search: (q) => `https://www.asos.com/search/?q=${encodeURIComponent(q)}` },
  // Brand destination links use home pages because the catalog is not a keyword search.
  tanishq: { home: "https://www.tanishq.co.in/", search: (q) => `https://www.tanishq.co.in/search?query=${encodeURIComponent(q)}` },
  caratLane: { home: "https://www.caratlane.com/", search: (q) => `https://www.caratlane.com/search?search=${encodeURIComponent(q)}` },
  giva: { home: "https://www.giva.co/", search: (q) => `https://www.giva.co/search?q=${encodeURIComponent(q)}` },
  // Pinterest search uses /search/pins/?q=<query>
  pinterest: { home: "https://www.pinterest.com/", search: (q) => `https://www.pinterest.com/search/pins/?q=${encodeURIComponent(q)}` },
};

function withAffiliateTag(storeId: StoreId, rawUrl: string): string {
  const affiliate = affiliateTags[storeId];
  if (!affiliate) return rawUrl;
  const url = new URL(rawUrl);
  url.searchParams.set(affiliate.parameter, affiliate.value);
  return url.toString();
}

export function storeHomeUrl(storeId: StoreId): string {
  return withAffiliateTag(storeId, config[storeId].home);
}

export function storeSearchUrl(storeId: StoreId, query: string): string {
  return withAffiliateTag(storeId, config[storeId].search(query.trim()));
}

/** Amazon India price refinement (`p_36`) accepts rupee values in paise. */
export function budgetSearchUrl(tier: "under499" | "under999" | "under1999" | "splurge", query = "women fashion") {
  const url = new URL(config.amazon.search(query.trim()));
  const maxPrice: Partial<Record<typeof tier, number>> = { under499: 499, under999: 999, under1999: 1999 };
  const max = maxPrice[tier];
  url.searchParams.set("rh", max ? `p_36:0-${max * 100}` : "p_36:200000-");
  return withAffiliateTag("amazon", url.toString());
}

export function inspirationUrl(platform: "pinterest" | "instagram", query: string): string {
  if (platform === "pinterest") return storeSearchUrl("pinterest", query);
  // Instagram hashtag destinations use a URL-safe hashtag, without spaces.
  const hashtag = query.trim().replace(/[^\p{L}\p{N}]/gu, "");
  return `https://www.instagram.com/explore/tags/${encodeURIComponent(hashtag)}/`;
}

export function socialUrl(platform: "instagram" | "pinterest"): string {
  return platform === "instagram" ? "https://www.instagram.com/" : "https://www.pinterest.com/";
}

export function contactUrl(): string {
  return `mailto:${brand.contactEmail}`;
}

export function shareWithBestieUrl(message: string, pageUrl = window.location.href): string {
  return `https://wa.me/?text=${encodeURIComponent(`${message} ${pageUrl}`)}`;
}

export function searchAllStores(query: string): Array<{ storeId: StoreId; url: string }> {
  const destinations: StoreId[] = ["amazon", "myntra", "ajio", "flipkart", "meesho", "nykaaFashion", "pinterest"];
  return destinations.map((storeId) => ({ storeId, url: storeSearchUrl(storeId, query) }));
}
