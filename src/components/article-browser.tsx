"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { PostCard } from "@/components/post-card";
import type { PostSummary } from "@/lib/posts";
import { CATEGORIES } from "@/lib/site";

const filters = ["All", ...CATEGORIES] as const;

export function ArticleBrowser({
  posts,
  featuredSlug,
}: {
  posts: PostSummary[];
  featuredSlug?: string;
}) {
  const [category, setCategory] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");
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

  return (
    <section aria-labelledby="latest-heading" className="mt-14">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Explore the library</p>
          <h2 id="latest-heading" className="mt-2 text-3xl font-bold tracking-tight">
            Latest articles
          </h2>
        </div>
        <label className="search-box flex w-full items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 md:max-w-sm">
          <Search aria-hidden="true" size={18} className="shrink-0 text-[var(--muted)]" />
          <span className="sr-only">Search articles</span>
          <input
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search guides and topics..."
            type="search"
            value={query}
          />
          {query && (
            <button
              aria-label="Clear search"
              className="focus-ring rounded p-1 text-[var(--muted)] hover:text-[var(--text)]"
              onClick={() => setQuery("")}
              type="button"
            >
              <X size={16} />
            </button>
          )}
        </label>
      </div>
      <div aria-label="Filter articles by category" className="mt-7 flex flex-wrap gap-2" role="group">
        {filters.map((filter) => (
          <button
            aria-pressed={category === filter}
            className={`filter-button rounded-full border px-4 py-2 text-sm transition ${
              category === filter
                ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]"
            }`}
            key={filter}
            onClick={() => setCategory(filter)}
            type="button"
          >
            {filter}
          </button>
        ))}
      </div>
      {visiblePosts.length ? (
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => <PostCard key={post.slug} post={post} />)}
        </div>
      ) : (
        <p className="mt-8 rounded-xl border border-dashed border-[var(--line)] p-8 text-center text-[var(--muted)]">
          No articles match that search. Try another keyword or category.
        </p>
      )}
    </section>
  );
}
