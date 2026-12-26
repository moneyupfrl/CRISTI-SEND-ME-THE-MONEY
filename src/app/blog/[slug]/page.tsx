import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { ArticleCover } from "@/components/article-cover";
import { CopyArticleLink } from "@/components/copy-article-link";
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

function plainTextFromHtml(html: string) {
  return html
    .replace(/<aside\b[\s\S]*?<\/aside>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function getHowToSteps(content: string, title: string) {
  const sections = Array.from(
    content
      .replace(/<aside\b[\s\S]*?<\/aside>/gi, "")
      .matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>([\s\S]*?)(?=<h2\b|$)/gi),
  )
    .map((section) => ({
      name: plainTextFromHtml(section[1] ?? ""),
      text: plainTextFromHtml(section[2] ?? ""),
    }))
    .filter(({ name, text }) =>
      name &&
      text &&
      !/frequently asked|faq|conclusion|final thoughts|sources|references/i.test(name),
    );
  const isStepByStep =
    /^how to\b/i.test(title) ||
    /step[- ]by[- ]step|step\s*(?:one|two|three|four|five|\d+)/i.test(content);

  return isStepByStep ? sections : [];
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug, post.category);
  const categoryHub = getCategoryHubForCategory(post.category);
  const articleUrl = `${SITE_URL}/blog/${post.slug}`;
  const howToSteps = getHowToSteps(post.content, post.title);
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
        dateModified: "2026-12-26",
        author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
        keywords: post.keywords.join(", "),
        articleSection: post.category,
        wordCount: plainTextFromHtml(post.content).split(/\s+/).filter(Boolean).length,
      },
      ...(howToSteps.length >= 2
        ? [{
            "@type": "HowTo",
            name: post.title,
            description: post.description,
            step: howToSteps.map((step) => ({
              "@type": "HowToStep",
              name: step.name,
              text: step.text,
            })),
          }]
        : []),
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
    <article className="article-page mx-auto max-w-6xl pb-10 pt-5 sm:pt-7">
      <ReadingProgress />
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        type="application/ld+json"
      />
      <Link className="back-home-button mb-5" href="/">
        <ArrowLeft aria-hidden="true" size={17} />
        <span>Back to Home</span>
      </Link>
      <div className="article-hero-frame mt-3 overflow-hidden rounded-xl">
        <ArticleCover
          category={post.category}
          className="article-cover--feature"
          slug={post.slug}
          title={post.title}
        />
      </div>
      <header className="article-head p-4 sm:p-6">
        <span className="category-pill" data-category={post.category}>{post.category}</span>
        <h1 className="editorial-title mt-2 text-xl font-bold leading-snug tracking-[-0.035em] sm:text-2xl">{post.title}</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--muted)] sm:text-base">{post.description}</p>
        <div className="byline-card mt-3 flex flex-col gap-2 p-3 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold">BrainPower Editorial Team</p>
            <p className="mt-0.5 text-[0.68rem] text-[var(--muted)]">Tested &amp; verified · Practical guidance, carefully checked</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <div className="flex flex-wrap items-center gap-x-2 text-xs text-[var(--muted)]">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readingTime} min read</span>
            </div>
            <CopyArticleLink url={articleUrl} />
          </div>
        </div>
      </header>

      <div className="article-layout mx-auto mt-6 max-w-5xl">
        <div className="article-main min-w-0">
          <section aria-labelledby="takeaways-title" className="takeaways-card">
            <p className="eyebrow">The short version</p>
            <h2 className="font-geometric mt-1.5 text-base font-bold" id="takeaways-title">Key takeaways</h2>
            <ul className="mt-3 space-y-2">
              {post.keyTakeaways.map((takeaway) => (
                <li className="flex gap-2.5 text-xs leading-5 text-[var(--muted)] sm:text-sm sm:leading-6" key={takeaway}>
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  {takeaway}
                </li>
              ))}
            </ul>
          </section>
          <div className="prose prose-base article-prose mt-5 max-w-none text-[15px] leading-relaxed" dangerouslySetInnerHTML={{ __html: post.content }} />
          {post.faqs && post.faqs.length > 0 && (
            <section aria-labelledby="faq-heading" className="article-faq mt-10">
              <div className="editorial-rule mb-4" />
              <p className="eyebrow">Good questions</p>
              <h2 className="editorial-title mt-1.5 text-xl font-bold sm:text-2xl" id="faq-heading">
                Frequently asked questions
              </h2>
              <div className="mt-3 divide-y divide-[var(--line)]">
                {post.faqs.map((faq) => (
                  <details className="article-faq-item py-3" key={faq.question}>
                    <summary className="cursor-pointer text-sm font-semibold leading-5">{faq.question}</summary>
                    <p className="mt-2 text-xs leading-5 text-[var(--muted)] sm:text-sm">{faq.answer}</p>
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
              <ol className="mt-2 space-y-1.5">
                {post.headings.map((heading, index) => (
                  <li key={heading.id}>
                    <a className="focus-ring flex gap-2 rounded text-xs leading-4 text-[var(--muted)] hover:text-[var(--accent)]" href={`#${heading.id}`}>
                      <span className="font-semibold text-[var(--accent)]">{String(index + 1).padStart(2, "0")}</span>
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="article-side-note mt-3">
            <p className="eyebrow">BrainPower standard</p>
            <p className="mt-1.5 text-xs leading-5 text-[var(--muted)]">
              Useful steps, clear limits, and details you can verify before you act.
            </p>
          </div>
        </aside>
      </div>
      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-10 border-t border-[var(--line)] pt-6">
          <div className="flex items-end justify-between gap-4">
            <div><p className="eyebrow">Keep exploring</p><h2 id="related-heading" className="mt-1.5 font-geometric text-xl font-bold sm:text-2xl">More in {post.category}</h2></div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => <PostCard key={item.slug} post={item} />)}
          </div>
        </section>
      )}
      <div className="mt-8 border-t border-[var(--line)] pt-6">
        <Link className="back-home-button" href="/">
          <ArrowLeft aria-hidden="true" size={17} />
          <span>Back to Home</span>
        </Link>
      </div>
    </article>
  );
}
