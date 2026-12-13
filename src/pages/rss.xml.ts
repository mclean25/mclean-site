import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL("https://mclean.sh");
  const posts = (await getCollection("posts")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  const feedUrl = new URL("/rss.xml", origin).href;
  const siteUrl = new URL("/", origin).href;

  const itemsXml = posts
    .map((post) => {
      const link = new URL(`/posts/${post.id}/`, origin).href;
      const description = post.data.description
        ? `\n      <description>${escapeXml(post.data.description)}</description>`
        : "";
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${post.data.pubDate.toUTCString()}</pubDate>${description}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Alex McLean</title>
    <link>${escapeXml(siteUrl)}</link>
    <description>Writing on software engineering, tooling, and TypeScript by Alex McLean.</description>
    <language>en</language>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
};
