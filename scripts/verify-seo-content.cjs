const fs = require("node:fs");
const path = require("node:path");
const matter = require("gray-matter");

const root = path.resolve(__dirname, "..");
const postsDirectory = path.join(root, "content/posts");
const expectedNewSlugs = [
  "best-free-ai-tools-for-students-research-without-plagiarism",
  "how-to-upscale-low-resolution-images-free-without-blur",
  "how-to-check-if-a-website-is-safe-before-entering-card-details",
  "whop-vs-gumroad-vs-payhip-for-selling-digital-products",
  "how-to-receive-international-payments-without-us-bank-account",
  "best-free-tools-to-make-faceless-youtube-shorts-and-tiktoks",
  "how-to-reduce-pc-fan-noise-and-overheating-while-gaming",
  "best-discord-voice-settings-for-clear-mic-audio-no-background-noise",
  "how-to-free-up-storage-space-on-windows-11-without-deleting-games",
  "how-to-merge-and-split-pdf-files-free-offline-windows-mac",
  "how-to-recover-unsaved-word-or-excel-document-after-crash",
  "how-to-speed-up-slow-wifi-on-android-and-iphone-fixes",
];
const errors = [];
const files = fs.readdirSync(postsDirectory)
  .filter((file) => file.endsWith(".md"))
  .sort();

if (files.length !== 32) {
  errors.push(`Expected 32 Markdown articles; found ${files.length}.`);
}

for (const slug of expectedNewSlugs) {
  if (!files.includes(`${slug}.md`)) {
    errors.push(`Missing new article: ${slug}.md`);
  }
}

for (const file of files) {
  const { data, content } = matter(fs.readFileSync(path.join(postsDirectory, file), "utf8"));
  const words = content.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? [];
  if (data.date !== "2026-12-26") {
    errors.push(`${file}: expected date 2026-12-26; found ${JSON.stringify(data.date)}.`);
  }
  if (!Array.isArray(data.faqs) || data.faqs.length !== 4) {
    errors.push(`${file}: expected exactly 4 FAQs.`);
  }
  if (words.length < 1000) {
    errors.push(`${file}: expected at least 1,000 body words; found ${words.length}.`);
  }

  const slug = path.basename(file, ".md");
  const renderedPath = path.join(root, `.next/server/app/blog/${slug}.html`);
  if (!fs.existsSync(renderedPath)) {
    errors.push(`Missing generated article page: ${slug}.html`);
    continue;
  }
  const html = fs.readFileSync(renderedPath, "utf8");
  const structuredData = [];
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      structuredData.push(JSON.parse(match[1]));
    } catch {
      errors.push(`${file}: generated JSON-LD is invalid JSON.`);
    }
  }
  const graph = structuredData.flatMap((entry) => entry?.["@graph"] ?? []);
  const blogPosting = graph.find((entry) => entry["@type"] === "BlogPosting");
  const faqPage = graph.find((entry) => entry["@type"] === "FAQPage");
  if (!blogPosting || blogPosting.dateModified !== "2026-12-26" || !blogPosting.wordCount) {
    errors.push(`${file}: missing BlogPosting dateModified or wordCount.`);
  }
  if (!faqPage || faqPage.mainEntity?.length !== 4) {
    errors.push(`${file}: generated FAQPage must contain 4 questions.`);
  }
  if (!graph.some((entry) => entry["@type"] === "BreadcrumbList")) {
    errors.push(`${file}: missing BreadcrumbList schema.`);
  }
  if (/^How to\b/i.test(data.title) && !graph.some((entry) => entry["@type"] === "HowTo" && entry.step?.length >= 2)) {
    errors.push(`${file}: missing HowTo schema steps.`);
  }
  if ((html.match(/class="article-related"/g) ?? []).length !== 2) {
    errors.push(`${file}: expected exactly 2 in-body related guide callouts.`);
  }
  if (!html.includes("Copy Article Link")) {
    errors.push(`${file}: missing Copy Article Link control.`);
  }
}

const filesToCheck = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(fullPath);
    else filesToCheck.push(fullPath);
  }
}
walk(path.join(root, "src"));
walk(postsDirectory);

const layoutSource = fs.readFileSync(path.join(root, "src/app/layout.tsx"), "utf8");
if (
  !layoutSource.includes('rel="alternate"') ||
  !layoutSource.includes('type="application/rss+xml"') ||
  !layoutSource.includes("/feed.xml")
) {
  errors.push("Root layout is missing the RSS alternate discovery link.");
}

const contactLinkPatterns = [
  /mailto:/i,
  /(?:href|to)\s*=\s*["'][^"']*(?:\/contact\b|\bcontact\b)[^"']*["']/i,
  /<(?:a|Link)\b[^>]*>\s*(?:Contact(?: us)?|Email us)\s*<\/(?:a|Link)>/i,
  /\[(?:Contact(?: us)?|Email us)\]\([^)]+\)/i,
];
for (const file of filesToCheck) {
  const source = fs.readFileSync(file, "utf8");
  if (contactLinkPatterns.some((pattern) => pattern.test(source))) {
    errors.push(`${path.relative(root, file)} contains a Contact or mailto link.`);
  }
}

for (const route of [
  "src/app/feed.xml/route.ts",
  "src/app/sitemap.ts",
  ".next/server/app/feed.xml/route.js",
  ".next/server/app/sitemap.xml/route.js",
]) {
  if (!fs.existsSync(path.join(root, route))) {
    errors.push(`Missing source or production build route: ${route}`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log("SEO verification passed: 32 articles, content metadata, rendered structured data, feed/sitemap routes, and contact-link scan.");
}
