import { getApiUrl } from "~/lib/api";
import { getSiteUrl } from "~/lib/seo";

const STATIC_PATHS = ["/", "/projects", "/blog", "/about", "/contact"];

type SitemapEntry = { path: string; lastmod?: string };

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

async function fetchEntries<T>(
  path: string,
  toEntry: (item: T) => SitemapEntry | null
): Promise<SitemapEntry[] | null> {
  try {
    const res = await fetch(`${getApiUrl()}${path}`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const json: { data?: T[] } = await res.json();
    return (json.data ?? [])
      .map(toEntry)
      .filter((entry): entry is SitemapEntry => entry !== null);
  } catch {
    // Strapi on Render may be cold or unreachable: fall back to static pages.
    return null;
  }
}

export async function loader() {
  const [projects, posts] = await Promise.all([
    fetchEntries<{ documentId?: string; updatedAt?: string }>(
      "/projects?fields[0]=documentId&fields[1]=updatedAt&sort[0]=date:desc&pagination[pageSize]=100",
      (p) => (p.documentId ? { path: `/projects/${p.documentId}`, lastmod: p.updatedAt } : null)
    ),
    fetchEntries<{ slug?: string; updatedAt?: string }>(
      "/posts?fields[0]=slug&fields[1]=updatedAt&sort[0]=date:desc&pagination[pageSize]=100",
      (p) => (p.slug ? { path: `/blog/${p.slug}`, lastmod: p.updatedAt } : null)
    ),
  ]);

  const siteUrl = getSiteUrl();
  const entries: SitemapEntry[] = [
    ...STATIC_PATHS.map((path) => ({ path })),
    ...(projects ?? []),
    ...(posts ?? []),
  ];

  const urls = entries
    .map(({ path, lastmod }) => {
      const loc = `<loc>${escapeXml(`${siteUrl}${path}`)}</loc>`;
      const mod = lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : "";
      return `  <url>${loc}${mod}</url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  // Cache for an hour on Vercel's CDN; only briefly if Strapi didn't answer.
  const complete = projects !== null && posts !== null;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": complete
        ? "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400"
        : "public, max-age=0, s-maxage=300",
    },
  });
}
