import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { ArticleBrowser } from "@/components/article-browser";
import { getAllPosts } from "@/lib/posts";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Ideas for a smarter everyday`,
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${SITE_NAME} — Ideas for a smarter everyday`,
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
    <div className="pb-10 pt-12 sm:pt-20">
      <section className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--muted)]">
          <Sparkles aria-hidden="true" className="text-[var(--accent)]" size={14} /> Better questions. Better answers.
        </span>
        <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-[-0.05em] sm:text-7xl">
          Make your next <span className="text-[var(--accent)]">idea</span> count.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
          {SITE_DESCRIPTION}
        </p>
        <Link className="focus-ring mt-7 inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 font-semibold text-white transition hover:opacity-90" href="/#latest-heading">
          Find your next read <ArrowDownRight aria-hidden="true" size={18} />
        </Link>
      </section>

      {featured && (
        <section aria-labelledby="featured-heading" className="mt-16">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--muted)]">
            <Sparkles aria-hidden="true" className="text-[var(--accent)]" size={16} /> Editor&apos;s pick
          </div>
          <article className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-7 sm:p-11">
            <div aria-hidden="true" className="absolute -right-20 -top-32 size-96 rounded-full bg-[var(--accent)] opacity-[0.07] blur-3xl" />
            <div className="relative max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="category-pill">{featured.category}</span>
                <time className="text-sm text-[var(--muted)]" dateTime={featured.date}>{formatDate(featured.date)}</time>
              </div>
              <h2 id="featured-heading" className="mt-6 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                <Link className="focus-ring rounded transition hover:text-[var(--accent)]" href={`/blog/${featured.slug}`}>{featured.title}</Link>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">{featured.description}</p>
              <Link className="focus-ring mt-8 inline-flex items-center gap-2 rounded font-semibold text-[var(--accent)]" href={`/blog/${featured.slug}`}>
                Read the guide <ArrowUpRight aria-hidden="true" size={17} />
              </Link>
            </div>
          </article>
        </section>
      )}
      <ArticleBrowser featuredSlug={featured?.slug} posts={posts} />
    </div>
  );
}
