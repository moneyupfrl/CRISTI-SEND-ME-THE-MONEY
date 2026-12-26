import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function cdata(value: string) {
  return `<![CDATA[${value.replace(/\]\]>/g, "]]]]><![CDATA[>")}]]>`;
}

export async function GET() {
  const posts = getAllPosts().sort(
    (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
  );
  const items = await Promise.all(
    posts.map(async (post) => {
      const article = await getPostBySlug(post.slug);
      if (!article) {
        throw new Error(`Unable to render RSS article: ${post.slug}`);
      }

      const url = `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`;
      const published = new Date(`${post.date}T00:00:00.000Z`).toUTCString();
      return [
        "<item>",
        `<title>${escapeXml(post.title)}</title>`,
        `<link>${escapeXml(url)}</link>`,
        `<guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `<description>${escapeXml(post.description)}</description>`,
        `<pubDate>${published}</pubDate>`,
        `<dc:creator>${escapeXml(SITE_NAME)} Editorial Team</dc:creator>`,
        `<dc:date>${escapeXml(post.date)}</dc:date>`,
        `<category>${escapeXml(post.category)}</category>`,
        ...post.keywords.map((keyword) => `<dc:subject>${escapeXml(keyword)}</dc:subject>`),
        `<content:encoded>${cdata(article.content)}</content:encoded>`,
        "</item>",
      ].join("");
    }),
  );

  const lastBuildDate = posts[0]
    ? new Date(`${posts[0].date}T00:00:00.000Z`).toUTCString()
    : new Date(0).toUTCString();
  const feed = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    "<channel>",
    `<title>${escapeXml(SITE_NAME)}</title>`,
    `<link>${escapeXml(SITE_URL)}</link>`,
    `<description>${escapeXml(SITE_DESCRIPTION)}</description>`,
    "<language>en-us</language>",
    `<lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    `<atom:link href="${escapeXml(`${SITE_URL}/feed.xml`)}" rel="self" type="application/rss+xml" />`,
    ...items,
    "</channel>",
    "</rss>",
  ].join("");

  return new Response(feed, {
    headers: {
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
