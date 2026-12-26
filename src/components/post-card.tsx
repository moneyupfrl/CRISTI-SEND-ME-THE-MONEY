import Link from "next/link";
import type { PostSummary } from "@/lib/posts";

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <article className="card group flex h-full flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 transition hover:-translate-y-1 hover:border-[var(--accent)]">
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="category-pill">{post.category}</span>
        <span className="text-xs text-[var(--muted)]">{post.readingTime} min read</span>
      </div>
      <h3 className="text-xl font-semibold leading-snug tracking-tight">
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
    </article>
  );
}
