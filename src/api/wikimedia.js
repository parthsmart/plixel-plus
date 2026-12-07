const ENDPOINT = "https://commons.wikimedia.org/w/api.php";

export function validateSearchQuery(rawQuery) {
  const query = String(rawQuery ?? "").trim();
  if (query.length < 2) {
    return { valid: false, error: "Please enter at least 2 characters to search." };
  }
  if (query.length > 80) {
    return { valid: false, error: "Search query must be 80 characters or fewer." };
  }
  return { valid: true, query };
}

export function buildWikimediaSearchUrl(query, limit = 18) {
  const url = new URL(ENDPOINT);
  url.search = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: query,
    gsrnamespace: "6",
    gsrlimit: String(limit),
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "600",
    format: "json",
    origin: "*",
  }).toString();
  return url;
}

export function normalizeImagePages(pages = {}) {
  return Object.values(pages)
    .map((page) => {
      const info = page.imageinfo?.[0];
      const thumb = info?.thumburl || info?.url;
      if (!thumb) return null;
      const cleanTitle = (page.title || "Untitled").replace(/^File:/, "");
      return {
        id: String(page.pageid || cleanTitle),
        title: cleanTitle,
        thumbUrl: thumb,
        fullUrl: info?.url || thumb,
        sourceUrl: info?.descriptionurl || thumb,
      };
    })
    .filter(Boolean);
}

export async function searchWikimediaImages(query, signal) {
  const url = buildWikimediaSearchUrl(query);
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Wikimedia API returned ${response.status}`);
  }
  const data = await response.json();
  return normalizeImagePages(data.query?.pages);
}
