const fs = require("node:fs");
const path = require("node:path");
const matter = require("gray-matter");

const root = path.resolve(__dirname, "..");
const postsDirectory = path.join(root, "content/posts");
const expectedNewSlugs = [
  "how-to-build-a-zero-based-monthly-budget-spreadsheet-beginners",
  "how-to-spot-fake-wire-transfer-and-payment-confirmation-receipts",
  "best-ways-to-save-on-international-currency-conversion-fees",
  "how-to-cancel-forgotten-subscriptions-and-stop-recurring-charges",
  "how-to-write-an-ats-friendly-resume-with-no-work-experience",
  "how-to-optimize-linkedin-profile-for-remote-jobs-checklist",
  "active-recall-and-spaced-repetition-study-schedule-for-exams",
  "how-to-prepare-for-a-remote-video-job-interview-tech-checklist",
  "best-free-offline-password-managers-windows-mac-android-iphone",
  "how-to-price-freelance-hourly-vs-project-rates-calculator-guide",
  "how-to-fix-steam-slow-download-speed-windows-11",
  "how-to-remove-metadata-and-location-data-from-photos-before-sharing",
  "how-to-start-paid-newsletter-on-substack-from-scratch",
  "how-to-monetize-youtube-shorts-without-ad-revenue-sponsorships-affiliates",
  "ugc-creator-rate-card-and-pitch-email-guide-beginners",
  "how-to-sell-notion-templates-and-google-sheets-online-guide",
  "print-on-demand-profit-margin-calculator-and-niche-guide",
  "how-to-spot-fake-remote-job-offers-and-online-task-scams",
  "affiliate-marketing-with-free-blog-and-seo-no-paid-ads",
  "how-to-set-up-multi-currency-payouts-for-remote-workers-and-creators",
];
const expectedLongSlugs = [
  "how-to-start-paid-newsletter-on-substack-from-scratch",
  "how-to-monetize-youtube-shorts-without-ad-revenue-sponsorships-affiliates",
  "ugc-creator-rate-card-and-pitch-email-guide-beginners",
  "how-to-sell-notion-templates-and-google-sheets-online-guide",
  "print-on-demand-profit-margin-calculator-and-niche-guide",
  "how-to-spot-fake-remote-job-offers-and-online-task-scams",
  "affiliate-marketing-with-free-blog-and-seo-no-paid-ads",
  "how-to-set-up-multi-currency-payouts-for-remote-workers-and-creators",
];
const expectedCategorySlugs = [
  "ai-tech",
  "make-money",
  "gaming",
  "how-to",
  "personal-finance",
  "career-study",
];
const errors = [];
const files = fs.readdirSync(postsDirectory)
  .filter((file) => file.endsWith(".md"))
  .sort();

if (files.length !== 52) {
  errors.push(`Expected 52 Markdown articles; found ${files.length}.`);
}

for (const slug of expectedNewSlugs) {
  if (!files.includes(`${slug}.md`)) {
    errors.push(`Missing new article: ${slug}.md`);
  }
}

const categoriesDirectory = path.join(root, ".next/server/app/category");
for (const slug of expectedCategorySlugs) {
  if (!fs.existsSync(path.join(categoriesDirectory, slug, ".html")) &&
      !fs.existsSync(path.join(categoriesDirectory, `${slug}.html`))) {
    errors.push(`Missing generated category hub: ${slug}.`);
  }
}

for (const file of files) {
  const { data, content } = matter(fs.readFileSync(path.join(postsDirectory, file), "utf8"));
  const slug = path.basename(file, ".md");
  const words = content.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? [];
  if (data.date !== "2026-12-26") {
    errors.push(`${file}: expected date 2026-12-26; found ${JSON.stringify(data.date)}.`);
  }
  if (!Array.isArray(data.faqs) || data.faqs.length !== 4) {
    errors.push(`${file}: expected exactly 4 FAQs.`);
  }
  const minimumWords = expectedLongSlugs.includes(slug) ? 1200 : 1101;
  if (words.length < minimumWords) {
    errors.push(`${file}: expected at least ${minimumWords} body words; found ${words.length}.`);
  }
  if (expectedLongSlugs.includes(slug) && data.category !== "Make Money") {
    errors.push(`${file}: expected category Make Money; found ${JSON.stringify(data.category)}.`);
  }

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

function findRenderedPage(candidates) {
  return candidates.map((candidate) => path.join(root, candidate)).find((candidate) => fs.existsSync(candidate));
}

const homepagePath = findRenderedPage([".next/server/app/index.html", ".next/server/app/page.html"]);
if (!homepagePath) {
  errors.push("Missing generated homepage HTML.");
} else {
  const homepage = fs.readFileSync(homepagePath, "utf8");
  if (!homepage.includes("Complete Guide Index")) {
    errors.push("Generated homepage is missing the Complete Guide Index.");
  }
  for (const file of files) {
    const slug = path.basename(file, ".md");
    if (!homepage.includes(`href="/blog/${slug}"`)) {
      errors.push(`Generated homepage is missing the 1-hop article link for ${slug}.`);
    }
  }
}

const guidesPath = findRenderedPage([".next/server/app/guides.html", ".next/server/app/guides/.html"]);
if (!guidesPath) {
  errors.push("Missing generated /guides directory page.");
} else {
  const guidesHtml = fs.readFileSync(guidesPath, "utf8");
  if (!guidesHtml.includes(" min read")) {
    errors.push("Generated /guides directory is missing reading times.");
  }
  for (const slug of expectedCategorySlugs) {
    if (!guidesHtml.includes(`href="/category/${slug}"`)) {
      errors.push(`Generated /guides directory is missing category hub ${slug}.`);
    }
  }
  for (const file of files) {
    const slug = path.basename(file, ".md");
    if (!guidesHtml.includes(`href="/blog/${slug}"`)) {
      errors.push(`Generated /guides directory is missing article ${slug}.`);
    }
  }
}

const indexNowKeyPath = path.join(root, "public/brainpower-indexnow-2026.txt");
if (
  !fs.existsSync(indexNowKeyPath) ||
  fs.readFileSync(indexNowKeyPath, "utf8").trim() !== "brainpower-indexnow-2026"
) {
  errors.push("Missing or invalid IndexNow key verification file.");
}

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
  "src/app/api/indexnow/route.ts",
  ".next/server/app/feed.xml/route.js",
  ".next/server/app/sitemap.xml/route.js",
  ".next/server/app/api/indexnow/route.js",
]) {
  if (!fs.existsSync(path.join(root, route))) {
    errors.push(`Missing source or production build route: ${route}`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log("SEO verification passed: 52 articles, six category hubs, rendered homepage index and /guides directory, IndexNow verification and route, metadata, schemas, feed/sitemap routes, and contact-link scan.");
}
