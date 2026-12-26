import Link from "next/link";
import { ArticleCover } from "@/components/article-cover";
import type { PostSummary } from "@/lib/posts";

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] transition hover:-translate-y-1 hover:border-[var(--accent)]">
      <Link aria-label={`Read ${post.title}`} className="focus-ring block overflow-hidden" href={`/blog/${post.slug}`}>
        <ArticleCover category={post.category} slug={post.slug} title={post.title} />
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="category-pill" data-category={post.category}>{post.category}</span>
          <span className="text-xs text-[var(--muted)]">{post.readingTime} min read</span>
        </div>
        <h3 className="font-serif text-xl font-bold leading-snug tracking-tight">
          <Link className="focus-ring transition group-hover:text-[var(--accent)]" href={`/blog/${post.slug}`}>
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-[var(--muted)]">{post.description}</p>
        <time className="mt-6 text-xs text-[var(--muted)]" dateTime={post.date}>
          {new Date(`${post.date}T12:00:00Z`).toLocaleDateString("en", {
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "UTC",
          })}
        </time>
      </div>
    </article>
  );
}
