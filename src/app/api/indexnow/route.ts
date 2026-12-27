import { CATEGORY_HUBS } from "@/lib/categories";
import { getAllPosts } from "@/lib/posts";

const SITE_URL = "https://brainpower-virid.vercel.app";
const INDEXNOW_KEY = "brainpower-indexnow-2026";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

export const dynamic = "force-dynamic";

async function submitUrls() {
  const urlList = [
    ...CATEGORY_HUBS.map((hub) => `${SITE_URL}/category/${hub.slug}`),
    ...getAllPosts().map((post) => `${SITE_URL}/blog/${post.slug}`),
  ];
  const upstream = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE_URL).host,
      key: INDEXNOW_KEY,
      keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
      urlList,
    }),
    cache: "no-store",
  });
  const details = await upstream.text();

  if (!upstream.ok) {
    return Response.json(
      { success: false, error: "IndexNow rejected the URL submission.", status: upstream.status, details },
      { status: 502 },
    );
  }

  return Response.json({ success: true, submitted: urlList.length, status: upstream.status });
}

export async function GET() {
  return submitUrls();
}

export async function POST() {
  return submitUrls();
}
