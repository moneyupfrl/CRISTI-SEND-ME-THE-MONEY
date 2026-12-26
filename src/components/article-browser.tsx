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
  const quickPicks = quickPickSlugs
    .map((slug) => posts.find((post) => post.slug === slug))
    .filter((post): post is PostSummary => post !== undefined);

  return (
    <section aria-labelledby="latest-heading" className="article-library mt-20">
      <div className="library-heading flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Browse the archive</p>
          <h2 id="latest-heading" className="editorial-title mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Guides for the next question.
          </h2>
        </div>
        <label className="search-box flex w-full items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 md:max-w-sm">
          <Search aria-hidden="true" size={18} className="shrink-0 text-[var(--muted)]" />
          <span className="sr-only">Search articles</span>
          <input
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search guides and topics"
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
            className={`filter-button category-filter-button rounded-full border px-4 py-2 text-sm font-semibold transition ${
              category === filter
                ? "is-active"
                : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]"
            }`}
            data-category={filter === "All" ? undefined : filter}
            key={filter}
            onClick={() => setCategory(filter)}
            type="button"
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-8 grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_19rem]">
        <div>
          {visiblePosts.length ? (
            <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
              {visiblePosts.map((post) => <PostCard key={post.slug} post={post} />)}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-8 text-center text-[var(--muted)]">
              No articles match that search. Try another keyword or category.
            </p>
          )}
        </div>

        <aside aria-label="Reader picks" className="article-library-rail space-y-5">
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
