import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORY_HUBS } from "@/lib/categories";
import { getAllPosts } from "@/lib/posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "All Guides",
  description: `Browse every ${SITE_NAME} guide by category, with summaries and reading times.`,
  alternates: { canonical: "/guides" },
  openGraph: {
    title: `All Guides | ${SITE_NAME}`,
    description: `Browse every ${SITE_NAME} guide by category, with summaries and reading times.`,
    url: `${SITE_URL}/guides`,
    type: "website",
  },
};

export default function GuidesPage() {
  const posts = getAllPosts();

  return (
    <div className="pb-8 pt-6">
      <header className="category-hub-header">
        <p className="eyebrow">BrainPower / Guide directory</p>
        <h1 className="editorial-title mt-2 max-w-4xl text-xl font-bold leading-snug tracking-[-0.035em] sm:text-2xl">
          All Guides
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--muted)] sm:text-base">
          Browse every practical BrainPower guide by topic, with a quick summary and estimated reading time.
        </p>
      </header>
      <div className="mt-6 space-y-7">
        {CATEGORY_HUBS.map((hub) => {
          const categoryPosts = posts.filter((post) => post.category === hub.category);
          return (
            <section aria-labelledby={`guides-${hub.slug}`} key={hub.slug}>
              <div className="editorial-rule mb-3" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h2 className="font-serif text-lg font-bold" id={`guides-${hub.slug}`}>
                  <Link className="focus-ring rounded hover:text-[var(--accent)]" href={`/category/${hub.slug}`}>
                    {hub.category}
                  </Link>
                </h2>
                <Link className="focus-ring rounded text-xs font-semibold text-[var(--accent)] hover:underline" href={`/category/${hub.slug}`}>
                  Category hub
                </Link>
              </div>
              <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{hub.description}</p>
              <ul className="mt-2 grid gap-x-5 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                {categoryPosts.map((post) => (
                  <li key={post.slug}>
                    <Link className="focus-ring rounded text-sm font-semibold leading-5 text-[var(--text)] hover:text-[var(--accent)]" href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                    <p className="mt-0.5 text-xs leading-5 text-[var(--muted)]">{post.description}</p>
                    <p className="mt-1 text-[0.68rem] font-semibold text-[var(--muted)]">{post.readingTime} min read</p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
