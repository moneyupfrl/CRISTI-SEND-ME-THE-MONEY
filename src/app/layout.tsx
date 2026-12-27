import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { CATEGORY_HUBS } from "@/lib/categories";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
    },
    {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon`,
        width: 96,
        height: 96,
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Real answers for everyday questions`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: ["AI guides", "technology", "make money online", "gaming guides", "how-to"],
  verification: { google: "22snbjrKobyxSO-hgoRyg6fOVmq0f6gLx1hFc11NAEE" },
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": `${SITE_URL}/feed.xml` },
  },
  icons: {
    icon: [{ url: `${SITE_URL}/icon`, type: "image/png", sizes: "96x96" }],
    apple: [{ url: `${SITE_URL}/apple-icon`, type: "image/png", sizes: "180x180" }],
    shortcut: [{ url: `${SITE_URL}/icon`, type: "image/png", sizes: "96x96" }],
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Real answers for everyday questions`,
    description: SITE_DESCRIPTION,
    images: [{
      url: `${SITE_URL}/opengraph-image`,
      width: 1200,
      height: 630,
      alt: "BrainPower — Learn everything in one place!",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [{
      url: `${SITE_URL}/opengraph-image`,
      alt: "BrainPower — Learn everything in one place!",
    }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link
          href={`${SITE_URL}/feed.xml`}
          rel="alternate"
          title={`${SITE_NAME} RSS feed`}
          type="application/rss+xml"
        />
      </head>
      <body className="min-h-screen antialiased">
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteStructuredData).replace(/</g, "\\u003c") }}
          type="application/ld+json"
        />
        <div className="flex min-h-screen flex-col">
          <header className="site-header">
            <div className="site-ribbon">
              <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 sm:px-6">
                <span>Independent ideas for a practical life</span>
                <span className="hidden sm:inline">A BRAINPOWER PUBLICATION</span>
              </div>
            </div>
            <nav aria-label="Main navigation" className="site-nav">
              <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
                <Link aria-label="BrainPower home" className="focus-ring flex shrink-0 items-center gap-2 rounded" href="/">
                  <span className="relative grid size-8 place-items-center rounded-md border border-white/25 bg-gradient-to-br from-[#303857] via-[#171b2d] to-[#10131f] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                    <span aria-hidden="true" className="ml-[-2px] font-sans text-[1.65rem] font-black leading-none tracking-[-0.12em] text-white">B</span>
                    <span aria-hidden="true" className="absolute right-[6px] top-[6px] h-2 w-0.5 rounded-sm bg-[#ffb84d]" />
                  </span>
                  <span className="font-serif text-xl font-bold tracking-[-0.04em] text-white sm:text-2xl">
                    Brain<span className="text-[#ff9878]">Power</span>
                  </span>
                </Link>
                <div className="hidden border-l border-white/15 pl-4 text-[0.68rem] leading-4 text-slate-300 lg:block">
                  Learn everything<br />in one place!
                </div>
                <div className="flex items-center gap-3 text-xs font-semibold text-slate-200 sm:gap-5 sm:text-sm">
                  <Link className="focus-ring rounded hover:text-white" href="/#latest-heading">Guides</Link>
                  <Link className="focus-ring rounded hover:text-white" href="/#topic-hubs">Topics</Link>
                  <Link className="focus-ring hidden rounded hover:text-white sm:inline" href="/about">Standards</Link>
                </div>
              </div>
            </nav>
          </header>
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6">{children}</main>
          <footer className="site-footer mt-10">
            <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
              <div>
                <Link className="font-serif text-2xl font-bold tracking-tight text-white" href="/">
                  Brain<span className="text-[#ff9878]">Power</span>
                </Link>
                <p className="mt-2 max-w-sm text-xs leading-5 text-slate-400">
                  Practical reporting and clear guides for the questions that come up at work, online, and at home.
                </p>
              </div>
              <div>
                <h2 className="footer-heading">Explore</h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {CATEGORY_HUBS.map((hub) => (
                    <li key={hub.slug}>
                      <Link className="focus-ring rounded hover:text-white" href={`/category/${hub.slug}`}>
                        {hub.category}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="footer-heading">Publication</h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  <li><Link className="focus-ring rounded hover:text-white" href="/guides">All Guides</Link></li>
                  <li><Link className="focus-ring rounded hover:text-white" href="/about">About BrainPower</Link></li>
                  <li><Link className="focus-ring rounded hover:text-white" href="/privacy-policy">Privacy policy</Link></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-white/10">
              <p className="mx-auto max-w-6xl px-4 py-3 text-xs text-slate-400 sm:px-6">
                © {new Date().getFullYear()} BrainPower. All rights reserved.
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
