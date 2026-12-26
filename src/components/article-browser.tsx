"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { PostCard } from "@/components/post-card";
import type { PostSummary } from "@/lib/posts";
import { CATEGORIES } from "@/lib/site";

const filters = ["All", ...CATEGORIES] as const;
const quickPickSlugs = [
  "use-chatgpt-to-analyze-spreadsheet",
  "fix-wifi-lag-online-gaming",
  "start-freelance-service-without-portfolio",
];

export function ArticleBrowser({
  posts,
  featuredSlug,
}: {
  posts: PostSummary[];
  featuredSlug?: string;
}) {
  const [category, setCategory] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);
  const visiblePosts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const matchesQuery =
        !normalized ||
        [post.title, post.description, post.category, ...post.keywords]
          .join(" ")
          .toLowerCase()
          .includes(normalized);
      const isFeaturedDefault = post.slug === featuredSlug && category === "All" && !normalized;
      return matchesCategory && matchesQuery && !isFeaturedDefault;
    });
  }, [category, featuredSlug, posts, query]);
  const displayedPosts = visiblePosts.slice(0, visibleCount);
  const quickPicks = quickPickSlugs
    .map((slug) => posts.find((post) => post.slug === slug))
    .filter((post): post is PostSummary => post !== undefined);

  return (
    <section aria-labelledby="latest-heading" className="article-library mt-10">
      <div className="library-heading flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Browse the archive</p>
          <h2 id="latest-heading" className="editorial-title mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Guides for the next question.
          </h2>
        </div>
        <label className="search-box flex w-full items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 md:max-w-sm">
          <Search aria-hidden="true" size={16} className="shrink-0 text-[var(--muted)]" />
          <span className="sr-only">Search articles</span>
          <input
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
            onChange={(event) => {
              setQuery(event.target.value);
              setVisibleCount(12);
            }}
            placeholder="Search guides and topics"
            type="search"
            value={query}
          />
          {query && (
            <button
              aria-label="Clear search"
              className="focus-ring rounded p-1 text-[var(--muted)] hover:text-[var(--text)]"
              onClick={() => {
                setQuery("");
                setVisibleCount(12);
              }}
              type="button"
            >
              <X size={16} />
            </button>
          )}
        </label>
      </div>
      <div aria-label="Filter articles by category" className="mt-4 flex flex-wrap gap-1.5" role="group">
        {filters.map((filter) => (
          <button
            aria-pressed={category === filter}
            className={`filter-button category-filter-button rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              category === filter
                ? "is-active"
                : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]"
            }`}
            data-category={filter === "All" ? undefined : filter}
            key={filter}
            onClick={() => {
              setCategory(filter);
              setVisibleCount(12);
            }}
            type="button"
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-5">
        <div>
          {displayedPosts.length ? (
            <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {displayedPosts.map((post) => <PostCard key={post.slug} post={post} />)}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-8 text-center text-[var(--muted)]">
              No articles match that search. Try another keyword or category.
            </p>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-xs text-[var(--muted)]">
            {visiblePosts.length
              ? `Showing ${displayedPosts.length} of ${visiblePosts.length} guides`
              : "No guides to show"}
          </p>
          {visibleCount < visiblePosts.length && (
            <button
              className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-xs font-bold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              onClick={() => setVisibleCount((count) => count + 12)}
              type="button"
            >
              Show more guides
            </button>
          )}
        </div>

        <aside aria-label="Reader picks" className="article-library-rail mt-5 grid gap-4 md:grid-cols-2">
          <section className="editorial-rail">
            <p className="eyebrow">The practical desk</p>
            <h3 className="mt-2 font-serif text-2xl font-bold">Start with a good question.</h3>
            <ol className="mt-5 divide-y divide-[var(--line)]">
              {quickPicks.map((post, index) => (
                <li className="py-4 first:pt-0 last:pb-0" key={post.slug}>
                  <Link className="focus-ring group flex gap-3 rounded" href={`/blog/${post.slug}`}>
                    <span className="font-serif text-xl font-bold text-[var(--accent)]">
                      0{index + 1}
                    </span>
                    <span className="text-sm font-semibold leading-5 group-hover:text-[var(--accent)]">
                      {post.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
          <section className="bookmark-card">
            <p className="eyebrow">A note for later</p>
            <h3 className="mt-2 font-serif text-2xl font-bold">Keep a clear answer close.</h3>
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
              Bookmark BrainPower for the next time a real-life question sends you searching.
            </p>
            <Link className="focus-ring mt-5 inline-flex rounded border-b border-[var(--accent)] pb-1 text-sm font-bold text-[var(--accent)]" href="/about">
              How we make our guides
            </Link>
          </section>
        </aside>
      </div>
    </section>
  );
}
