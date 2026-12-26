import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";
import { CATEGORIES } from "@/lib/site";

const postsDirectory = path.join(process.cwd(), "content/posts");
const wordsPerMinute = 220;

export type Category = (typeof CATEGORIES)[number];

export type PostSummary = {
  title: string;
  description: string;
  date: string;
  category: Category;
  slug: string;
  keywords: string[];
  keyTakeaways: string[];
  readingTime: number;
};

export type Heading = { id: string; text: string };
export type FAQ = { question: string; answer: string };
export type Post = PostSummary & {
  content: string;
  headings: Heading[];
  faqs?: FAQ[];
};

function isCategory(value: unknown): value is Category {
  return typeof value === "string" && CATEGORIES.includes(value as Category);
}

function isFAQ(value: unknown): value is FAQ {
  return (
    typeof value === "object" &&
    value !== null &&
    "question" in value &&
    "answer" in value &&
    typeof value.question === "string" &&
    value.question.trim().length > 0 &&
    typeof value.answer === "string" &&
    value.answer.trim().length > 0
  );
}

function getPostFiles() {
  return fs.readdirSync(postsDirectory).filter((file) => file.endsWith(".md"));
}

function getPostData(fileName: string) {
  const source = fs.readFileSync(path.join(postsDirectory, fileName), "utf8");
  const { data, content } = matter(source);
  const slug = path.basename(fileName, ".md");
  const rawFaqs: unknown = data.faqs;
  let faqs: FAQ[] | undefined;

  if (rawFaqs !== undefined) {
    if (!Array.isArray(rawFaqs) || !rawFaqs.every(isFAQ)) {
      throw new Error(`Invalid FAQ frontmatter in ${fileName}`);
    }
    faqs = rawFaqs.filter(isFAQ);
  }

  if (
    typeof data.title !== "string" ||
    typeof data.description !== "string" ||
    typeof data.date !== "string" ||
    typeof data.slug !== "string" ||
    data.slug !== slug ||
    !isCategory(data.category) ||
    !Array.isArray(data.keywords) ||
    !data.keywords.every((keyword: unknown) => typeof keyword === "string") ||
    !Array.isArray(data.takeaways) ||
    data.takeaways.length < 3 ||
    !data.takeaways.every((takeaway: unknown) => typeof takeaway === "string")
  ) {
    throw new Error(`Invalid required frontmatter in ${fileName}`);
  }

  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return {
    source: content,
    faqs,
    post: {
      title: data.title,
      description: data.description,
      date: data.date,
      category: data.category,
      slug,
      keywords: data.keywords,
      keyTakeaways: data.takeaways,
      readingTime: Math.max(1, Math.ceil(words / wordsPerMinute)),
    } satisfies PostSummary,
  };
}

function plainText(node: { type?: string; value?: string; children?: unknown[] }): string {
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? [])
    .map((child) => plainText(child as { type?: string; value?: string; children?: unknown[] }))
    .join("");
}

function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getRelatedGuides(post: PostSummary) {
  const keywords = new Set(post.keywords.map((keyword) => keyword.toLowerCase()));
  return getAllPosts()
    .filter((candidate) => candidate.slug !== post.slug && candidate.category === post.category)
    .map((candidate) => ({
      candidate,
      relevance: candidate.keywords.reduce(
        (score, keyword) => score + Number(keywords.has(keyword.toLowerCase())),
        0,
      ),
    }))
    .sort((a, b) => b.relevance - a.relevance || a.candidate.slug.localeCompare(b.candidate.slug))
    .slice(0, 2)
    .map(({ candidate }) => candidate);
}

function createRelatedCallout(related: PostSummary, category: Category, index: number) {
  const label = index === 0 ? "Start here · Related guide" : "Keep reading · Related guide";
  return [
    '<aside class="article-related">',
    `<p class="article-related-label">${label}</p>`,
    `<a href="/blog/${encodeURIComponent(related.slug)}">${escapeHtml(related.title)}</a>`,
    `<span>More practical guides in ${escapeHtml(category)}</span>`,
    "</aside>",
  ].join("");
}

function injectRelatedGuides(content: string, post: PostSummary) {
  const related = getRelatedGuides(post);
  if (related.length === 0) return content;

  const paragraphEnds = [...content.matchAll(/<\/p>/g)];
  if (paragraphEnds.length === 0) {
    return `${content}${related.map((guide, index) =>
      createRelatedCallout(guide, post.category, index),
    ).join("")}`;
  }

  const insertionPoints = related.map((_, index) => {
    const ratio = index === 0 ? 0.25 : 0.62;
    const paragraph = paragraphEnds[Math.min(
      paragraphEnds.length - 1,
      Math.floor(paragraphEnds.length * ratio),
    )];
    return (paragraph.index ?? 0) + paragraph[0].length;
  });
  let result = content;
  related
    .map((guide, index) => ({
      guide,
      index,
      insertionPoint: insertionPoints[index],
    }))
    .sort((a, b) => b.insertionPoint - a.insertionPoint)
    .forEach(({ guide, index, insertionPoint }) => {
      result = `${result.slice(0, insertionPoint)}${createRelatedCallout(guide, post.category, index)}${result.slice(insertionPoint)}`;
    });
  return result;
}

export function getAllPosts(): PostSummary[] {
  return getPostFiles()
    .map((file) => getPostData(file).post)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostSlugs() {
  return getPostFiles().map((file) => file.replace(/\.md$/, ""));
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const fileName = `${slug}.md`;
  if (!getPostFiles().includes(fileName)) return undefined;
  const { post, source, faqs } = getPostData(fileName);
  const tree = remark().parse(source);
  const headings: Heading[] = [];

  for (const node of tree.children) {
    if (node.type === "heading" && node.depth === 2) {
      const text = plainText(node);
      headings.push({ text, id: slugifyHeading(text) });
    }
  }

  let headingIndex = 0;
  const rendered = await remark().use(remarkHtml).process(source);
  const contentWithHeadings = String(rendered).replace(/<h2>(.*?)<\/h2>/g, (match, text: string) => {
    const heading = headings[headingIndex++];
    return heading ? `<h2 id="${heading.id}">${text}</h2>` : match;
  });
  const content = injectRelatedGuides(contentWithHeadings, post);

  return { ...post, content, headings, faqs };
}

export function getRelatedPosts(slug: string, category: Category, limit = 3) {
  return getAllPosts()
    .filter((post) => post.slug !== slug && post.category === category)
    .slice(0, limit);
}

export function getPostsByCategory(category: Category) {
  return getAllPosts().filter((post) => post.category === category);
}
