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

  return (
    <div className="pb-14 pt-10 sm:pt-16">
      <section className="home-intro">
        <div className="max-w-3xl">
          <p className="eyebrow">Independent guides for everyday questions</p>
          <h1 className="editorial-title mt-5 text-5xl font-bold leading-[0.98] tracking-[-0.055em] sm:text-7xl">
            Real answers for the things you&apos;re figuring out.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
            Clear-eyed tool guides, useful reporting, and step-by-step help for work, tech, money, and home.
          </p>
          <Link className="focus-ring mt-7 inline-flex items-center gap-2 rounded-sm bg-[var(--text)] px-5 py-3 font-semibold text-[var(--background)] transition hover:bg-[var(--accent)]" href="/#latest-heading">
            Find your next read <ArrowDownRight aria-hidden="true" size={18} />
          </Link>
        </div>
        <div aria-hidden="true" className="home-index hidden lg:block">
          <span>01</span>
          <span>Useful, not noisy.</span>
          <span>Start anywhere.</span>
        </div>
      </section>
      <nav aria-label="Explore topic guides" className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5" id="topic-hubs">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Browse by topic</span>
        <div className="flex flex-wrap gap-2">
          {CATEGORY_HUBS.map((hub) => (
            <Link
              className="category-pill transition hover:brightness-95"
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
        <section aria-labelledby="featured-heading" className="mt-14 sm:mt-20">
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="eyebrow">Latest story</p>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
              The lead story
            </span>
          </div>
          <article className="feature-card grid overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] lg:grid-cols-[1.02fr_0.98fr]">
            <div className="feature-copy flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3">
                <span className="category-pill" data-category={featured.category}>{featured.category}</span>
                <time className="text-sm text-[var(--muted)]" dateTime={featured.date}>{formatDate(featured.date)}</time>
              </div>
              <h2 id="featured-heading" className="editorial-title mt-6 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                <Link className="focus-ring rounded transition hover:text-[var(--accent)]" href={`/blog/${featured.slug}`}>{featured.title}</Link>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">{featured.description}</p>
              <Link className="focus-ring mt-8 inline-flex w-fit items-center gap-2 rounded font-bold text-[var(--accent)]" href={`/blog/${featured.slug}`}>
                Read the guide <ArrowUpRight aria-hidden="true" size={17} />
              </Link>
            </div>
            <Link aria-label={`Read ${featured.title}`} className="focus-ring order-first overflow-hidden lg:order-last" href={`/blog/${featured.slug}`}>
              <ArticleCover
                category={featured.category}
                className="article-cover--feature"
                slug={featured.slug}
                title={featured.title}
              />
            </Link>
          </article>
        </section>
      )}
      <ArticleBrowser featuredSlug={featured?.slug} posts={posts} />
    </div>
  );
}
