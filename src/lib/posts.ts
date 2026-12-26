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
export type Post = PostSummary & { content: string; headings: Heading[] };

function isCategory(value: unknown): value is Category {
  return typeof value === "string" && CATEGORIES.includes(value as Category);
}

function getPostFiles() {
  return fs.readdirSync(postsDirectory).filter((file) => file.endsWith(".md"));
}

function getPostData(fileName: string) {
  const source = fs.readFileSync(path.join(postsDirectory, fileName), "utf8");
  const { data, content } = matter(source);
  const slug = path.basename(fileName, ".md");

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
  const { post, source } = getPostData(fileName);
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
  const content = String(rendered).replace(/<h2>(.*?)<\/h2>/g, (match, text: string) => {
    const heading = headings[headingIndex++];
    return heading ? `<h2 id="${heading.id}">${text}</h2>` : match;
  });

  return { ...post, content, headings };
}

export function getRelatedPosts(slug: string, category: Category, limit = 3) {
  return getAllPosts()
    .filter((post) => post.slug !== slug && post.category === category)
    .slice(0, limit);
}
