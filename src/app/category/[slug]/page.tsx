import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/post-card";
import { CATEGORY_HUBS, getCategoryHub } from "@/lib/categories";
import { getPostsByCategory } from "@/lib/posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CATEGORY_HUBS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const hub = getCategoryHub(slug);
  if (!hub) return {};

  const url = `${SITE_URL}/category/${hub.slug}`;
  return {
    title: hub.title,
    description: hub.description,
    alternates: { canonical: `/category/${hub.slug}` },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      title: hub.title,
      description: hub.description,
    },
    twitter: {
      card: "summary",
      title: hub.title,
      description: hub.description,
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const hub = getCategoryHub(slug);
  if (!hub) notFound();

  const posts = getPostsByCategory(hub.category);
  return (
    <div className="pb-8 pt-6">
      <Link className="back-home-button mb-4" href="/">
        <ArrowLeft aria-hidden="true" size={17} />
        <span>Back to Home</span>
      </Link>
      <header className="category-hub-header">
        <p className="eyebrow">BrainPower / {hub.category}</p>
        <h1 className="editorial-title mt-2 max-w-4xl text-xl font-bold leading-snug tracking-[-0.035em] sm:text-2xl">
          {hub.category} guides for the questions that matter.
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--muted)] sm:text-base">
          {hub.intro}
        </p>
        <p className="mt-3 text-xs font-semibold text-[var(--muted)]">
          {posts.length} practical {posts.length === 1 ? "guide" : "guides"} in this section
        </p>
      </header>
      <section aria-labelledby="category-articles-heading" className="mt-7">
        <div className="editorial-rule mb-4" />
        <h2 className="font-serif text-xl font-bold" id="category-articles-heading">
          Browse {hub.category}
        </h2>
        {posts.length > 0 ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => <PostCard key={post.slug} post={post} />)}
          </div>
        ) : (
          <p className="mt-6 text-[var(--muted)]">New guides for this topic are on the way.</p>
        )}
      </section>
    </div>
  );
}
