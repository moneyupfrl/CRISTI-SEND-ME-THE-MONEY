import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { ArticleCover } from "@/components/article-cover";
import { PostCard } from "@/components/post-card";
import { ReadingProgress } from "@/components/reading-progress";
import { getCategoryHubForCategory } from "@/lib/categories";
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
  const imageUrl = `${url}/opengraph-image`;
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
      images: [{ url: imageUrl, width: 1200, height: 630, alt: post.title }],
      publishedTime: new Date(`${post.date}T12:00:00Z`).toISOString(),
      tags: post.keywords,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [imageUrl],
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
  const categoryHub = getCategoryHubForCategory(post.category);
  const articleUrl = `${SITE_URL}/blog/${post.slug}`;
  const breadcrumbItems = [
    { name: "Home", item: SITE_URL },
    ...(categoryHub
      ? [{ name: post.category, item: `${SITE_URL}/category/${categoryHub.slug}` }]
      : []),
    { name: post.title, item: articleUrl },
  ];
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
        keywords: post.keywords.join(", "),
        articleSection: post.category,
        wordCount: post.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: item.item,
        })),
      },
      ...(post.faqs?.length
        ? [{
            "@type": "FAQPage",
            mainEntity: post.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }]
        : []),
    ],
  };

  return (
    <article className="article-page mx-auto max-w-7xl pb-14 pt-7 sm:pt-10">
      <ReadingProgress />
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        type="application/ld+json"
      />
      <Link className="focus-ring inline-flex items-center gap-2 rounded text-sm font-medium text-[var(--muted)] hover:text-[var(--accent)]" href="/">
        <ArrowLeft aria-hidden="true" size={16} /> All articles
      </Link>
      <div className="article-hero-frame mt-5 overflow-hidden rounded-3xl">
        <ArticleCover
          category={post.category}
          className="article-cover--feature"
          slug={post.slug}
          title={post.title}
        />
      </div>
      <header className="article-head">
        <span className="category-pill" data-category={post.category}>{post.category}</span>
        <h1 className="editorial-title mt-5 text-4xl font-bold leading-[1.03] tracking-[-0.045em] sm:text-6xl">{post.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--muted)] sm:text-xl">{post.description}</p>
        <div className="byline-card mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold">BrainPower Editorial Team</p>
            <p className="mt-1 text-xs text-[var(--muted)]">Tested &amp; verified · Practical guidance, carefully checked</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--muted)]">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime} min read</span>
          </div>
        </div>
      </header>

      <div className="article-layout mx-auto mt-9 max-w-6xl">
        <div className="article-main min-w-0">
          <section aria-labelledby="takeaways-title" className="takeaways-card">
            <p className="eyebrow">The short version</p>
            <h2 className="font-geometric mt-2 text-2xl font-bold" id="takeaways-title">Key takeaways</h2>
            <ul className="mt-4 space-y-3">
              {post.keyTakeaways.map((takeaway) => (
                <li className="flex gap-3 text-sm leading-6 text-[var(--muted)]" key={takeaway}>
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  {takeaway}
                </li>
              ))}
            </ul>
          </section>
          <div className="prose prose-lg article-prose mt-9 max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
          {post.faqs && post.faqs.length > 0 && (
            <section aria-labelledby="faq-heading" className="article-faq mt-14">
              <div className="editorial-rule mb-6" />
              <p className="eyebrow">Good questions</p>
              <h2 className="editorial-title mt-2 text-3xl font-bold" id="faq-heading">
                Frequently asked questions
              </h2>
              <div className="mt-5 divide-y divide-[var(--line)]">
                {post.faqs.map((faq) => (
                  <details className="article-faq-item py-4" key={faq.question}>
                    <summary className="cursor-pointer font-semibold leading-6">{faq.question}</summary>
                    <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>
        <aside className="article-sidebar">
          {post.headings.length > 0 && (
            <nav aria-label="In this guide" className="contents-card">
              <p className="eyebrow">On this page</p>
              <ol className="mt-3 space-y-2">
                {post.headings.map((heading, index) => (
                  <li key={heading.id}>
                    <a className="focus-ring flex gap-2 rounded text-sm leading-5 text-[var(--muted)] hover:text-[var(--accent)]" href={`#${heading.id}`}>
                      <span className="font-semibold text-[var(--accent)]">{String(index + 1).padStart(2, "0")}</span>
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="article-side-note mt-5">
            <p className="eyebrow">BrainPower standard</p>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              Useful steps, clear limits, and details you can verify before you act.
            </p>
          </div>
        </aside>
      </div>
      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-16 border-t border-[var(--line)] pt-10">
          <div className="flex items-end justify-between gap-4">
            <div><p className="eyebrow">Keep exploring</p><h2 id="related-heading" className="mt-2 font-geometric text-3xl font-bold">More in {post.category}</h2></div>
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
