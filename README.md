# BrainPower

BrainPower is a fast, Markdown-powered magazine built with Next.js App Router, TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Add articles as Markdown files in `content/posts/`. Each post needs `title`, `description`, `date` (`YYYY-MM-DD`), `category`, `slug`, and `keywords` frontmatter. Article pages and the sitemap are generated from these files at build time.

Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin (for example, `https://your-domain.com`) before deploying. Without it, metadata uses `https://brainpower-virid.vercel.app`.

```bash
npm run build
npm start
```
