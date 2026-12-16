import { getSiteUrl } from "~/lib/seo";

export function loader() {
  const body = `User-agent: *
Allow: /

Sitemap: ${getSiteUrl()}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400",
    },
  });
}
