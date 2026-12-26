import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/post-card";
import { getPostBySlug, getPostSlugs, getRelatedPosts } from "@/lib/posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: SITE_NAME,
      title: post.title,
      description: post.description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: post.title }],
      publishedTime: new Date(`${post.date}T12:00:00Z`).toISOString(),
      tags: post.keywords,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["/opengraph-image"],
    },
  };
}

function formatDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug, post.category);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog/${post.slug}` },
    keywords: post.keywords.join(", "),
    articleSection: post.category,
    wordCount: post.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length,
  };

  return (
    <article className="mx-auto max-w-4xl pb-12 pt-10 sm:pt-16">
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        type="application/ld+json"
      />
      <Link className="focus-ring inline-flex items-center gap-2 rounded text-sm font-medium text-[var(--muted)] hover:text-[var(--accent)]" href="/">
        <ArrowLeft aria-hidden="true" size={16} /> All articles
      </Link>
      <header className="mt-9">
        <span className="category-pill">{post.category}</span>
        <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-[-0.04em] sm:text-6xl">{post.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--muted)]">{post.description}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--muted)]">
          <span>By the BrainPower team</span><span aria-hidden="true">·</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time><span aria-hidden="true">·</span>
          <span>{post.readingTime} min read</span>
        </div>
      </header>
      {post.headings.length > 0 && (
        <nav aria-label="Table of contents" className="mt-10 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
          <h2 className="font-bold">In this guide</h2>
          <ol className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            {post.headings.map((heading) => (
              <li key={heading.id}><a className="focus-ring rounded text-[var(--muted)] hover:text-[var(--accent)]" href={`#${heading.id}`}>{heading.text}</a></li>
            ))}
          </ol>
        </nav>
      )}
      <div className="prose prose-lg mt-10 max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-16 border-t border-[var(--line)] pt-10">
          <div className="flex items-end justify-between gap-4">
            <div><p className="eyebrow">Keep exploring</p><h2 id="related-heading" className="mt-2 text-2xl font-bold">More in {post.category}</h2></div>
            <Link className="focus-ring hidden items-center gap-1 rounded text-sm font-semibold text-[var(--accent)] sm:inline-flex" href="/#latest-heading">All articles <ArrowUpRight size={15} /></Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => <PostCard key={item.slug} post={item} />)}
          </div>
        </section>
      )}
    </article>
  );
}
