import type { Metadata } from "next";
import Link from "next/link";
import { BrainCircuit } from "lucide-react";
import "./globals.css";
import { CATEGORY_HUBS } from "@/lib/categories";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Real answers for everyday questions`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: ["AI guides", "technology", "make money online", "gaming guides", "how-to"],
  verification: { google: "22snbjrKobyxSO-hgoRyg6fOVmq0f6gLx1hFc11NAEE" },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Real answers for everyday questions`,
    description: SITE_DESCRIPTION,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "BrainPower" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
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
                  <span className="grid size-8 place-items-center rounded-md bg-white/10 text-[#ff9878]">
                    <BrainCircuit aria-hidden="true" size={19} />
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
