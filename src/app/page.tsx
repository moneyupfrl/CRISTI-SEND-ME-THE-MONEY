import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ArticleBrowser } from "@/components/article-browser";
import { ArticleCover } from "@/components/article-cover";
import { CATEGORY_HUBS } from "@/lib/categories";
import { getAllPosts } from "@/lib/posts";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Real answers for everyday questions`,
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${SITE_NAME} — Real answers for everyday questions`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: SITE_NAME, description: SITE_DESCRIPTION },
};

function formatDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function HomePage() {
  const posts = getAllPosts();
  const featured = posts[0];
  const moreReads = posts.filter((post) => post.slug !== featured?.slug).slice(0, 3);

  return (
    <div className="pb-10 pt-6 sm:pt-8">
      <section className="home-intro">
        <div>
          <p className="eyebrow">BrainPower / The practical knowledge desk</p>
          <h1 className="editorial-title mt-3 max-w-4xl text-2xl font-bold leading-tight tracking-[-0.04em] sm:text-3xl">
            Answers worth your attention.
          </h1>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-2xl text-sm leading-6 text-[var(--muted)] sm:text-base">
              Real-world explainers, carefully checked tools, and step-by-step guides for the things you need to get done.
            </p>
            <Link className="focus-ring inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--text)] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[var(--accent)]" href="/#latest-heading">
              Browse the guides <ArrowDownRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <nav aria-label="Explore topic guides" className="topic-nav mt-4" id="topic-hubs">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Explore a section</span>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {CATEGORY_HUBS.map((hub) => (
            <Link
              className="category-pill transition hover:-translate-y-0.5"
              data-category={hub.category}
              href={`/category/${hub.slug}`}
              key={hub.slug}
            >
              {hub.category}
            </Link>
          ))}
        </div>
      </nav>

      {featured && (
        <section aria-labelledby="featured-heading" className="mt-6">
          <div className="bento-grid">
            <article className="bento-feature card group">
              <Link aria-label={`Read ${featured.title}`} className="bento-cover-link focus-ring" href={`/blog/${featured.slug}`}>
                <ArticleCover
                  category={featured.category}
                  className="article-cover--feature"
                  slug={featured.slug}
                  title={featured.title}
                />
              </Link>
              <div className="bento-feature-copy">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="category-pill" data-category={featured.category}>{featured.category}</span>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Latest field guide</span>
                </div>
                <h2 className="editorial-title mt-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl" id="featured-heading">
                  <Link className="focus-ring rounded transition hover:text-[var(--accent)]" href={`/blog/${featured.slug}`}>
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">{featured.description}</p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-3">
                  <time className="text-xs font-medium text-[var(--muted)]" dateTime={featured.date}>
                    {formatDate(featured.date)}
                  </time>
                  <Link className="focus-ring inline-flex items-center gap-1 rounded text-sm font-bold text-[var(--accent)]" href={`/blog/${featured.slug}`}>
                    Read the guide <ArrowUpRight aria-hidden="true" size={16} />
                  </Link>
                </div>
              </div>
            </article>

            <aside aria-label="More from BrainPower" className="bento-rail">
              <div className="bento-rail-intro">
                <p className="eyebrow">The field notes</p>
                <h2 className="editorial-title mt-2 text-2xl font-bold leading-tight sm:text-3xl">
                  A better next step starts here.
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Practical reading for the questions that don&apos;t fit in a search snippet.
                </p>
              </div>
              <ol className="bento-picks">
                {moreReads.map((post, index) => (
                  <li key={post.slug}>
                    <Link className="focus-ring group flex gap-3 rounded" href={`/blog/${post.slug}`}>
                      <span className="font-serif text-2xl font-bold text-[#ff9878]">0{index + 1}</span>
                      <span>
                        <span className="block text-[0.65rem] font-bold uppercase tracking-[0.12em] text-slate-400">{post.category}</span>
                        <span className="mt-1 block text-sm font-semibold leading-5 text-white group-hover:text-[#ff9878]">{post.title}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
              <p className="bento-date">{featured ? formatDate(featured.date) : "BrainPower"}</p>
            </aside>
          </div>
        </section>
      )}
      <ArticleBrowser featuredSlug={featured?.slug} posts={posts} />
      <section aria-labelledby="complete-guide-index-heading" className="mt-7">
        <div className="editorial-rule mb-3" />
        <h2 className="font-serif text-lg font-bold" id="complete-guide-index-heading">
          Complete Guide Index
        </h2>
        <div className="mt-3 grid gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_HUBS.map((hub) => (
            <section aria-labelledby={`home-index-${hub.slug}`} key={hub.slug}>
              <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--muted)]" id={`home-index-${hub.slug}`}>
                <Link className="focus-ring rounded hover:text-[var(--accent)]" href={`/category/${hub.slug}`}>
                  {hub.category}
                </Link>
              </h3>
              <ul className="mt-1.5 space-y-1">
                {posts.filter((post) => post.category === hub.category).map((post) => (
                  <li key={post.slug}>
                    <Link className="focus-ring rounded text-xs leading-5 text-[var(--text)] hover:text-[var(--accent)]" href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
