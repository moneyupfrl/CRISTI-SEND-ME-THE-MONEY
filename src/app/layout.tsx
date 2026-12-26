import type { Metadata } from "next";
import Link from "next/link";
import { BrainCircuit, Mail } from "lucide-react";
import "./globals.css";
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
    title: `${SITE_NAME} — Ideas for a smarter everyday`,
    description: SITE_DESCRIPTION,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "BrainPower" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Ideas for a smarter everyday`,
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="focus-ring transition hover:text-[var(--text)]" href={href}>{children}</Link>;
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <div className="flex min-h-screen flex-col">
          <header className="site-header">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="site-ribbon">
                <span>Independent ideas for a practical life</span>
                <span className="hidden sm:inline">A BRAINPOWER PUBLICATION</span>
              </div>
              <div className="flex items-center justify-between gap-6 py-5">
                <Link aria-label="BrainPower home" className="focus-ring flex items-center gap-3 rounded" href="/">
                  <span className="grid size-11 place-items-center rounded-sm bg-[var(--text)] text-[var(--background)]">
                    <BrainCircuit aria-hidden="true" size={24} />
                  </span>
                  <span className="font-serif text-2xl font-bold tracking-[-0.04em] sm:text-3xl">
                    Brain<span className="text-[var(--accent)]">Power</span>
                  </span>
                </Link>
                <p className="hidden border-l border-[var(--line)] pl-5 text-xs leading-5 text-[var(--muted)] lg:block">
                  Real-world answers.<br />Useful steps. No noise.
                </p>
                <nav aria-label="Main navigation" className="flex items-center gap-4 text-sm font-semibold sm:gap-8">
                  <Link className="focus-ring rounded hover:text-[var(--accent)]" href="/#latest-heading">Guides</Link>
                  <Link className="focus-ring rounded hover:text-[var(--accent)]" href="/#topic-hubs">Topics</Link>
                  <Link className="focus-ring rounded hover:text-[var(--accent)]" href="/about">Our standards</Link>
                  <Link className="focus-ring rounded hover:text-[var(--accent)]" href="/contact">Contact</Link>
                </nav>
              </div>
            </div>
          </header>
          <main className="mx-auto w-full max-w-7xl flex-1 px-5 sm:px-8">{children}</main>
          <footer className="site-footer mt-20">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div>
                <Link className="font-serif text-xl font-bold tracking-tight" href="/">Brain<span className="text-[var(--accent)]">Power</span></Link>
                <p className="mt-1 text-sm text-[var(--muted)]">Curious minds. Clear answers. Useful ideas.</p>
              </div>
              <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--muted)]">
                <FooterLink href="/about">Our standards</FooterLink>
                <FooterLink href="/contact">Contact</FooterLink>
                <FooterLink href="/privacy-policy">Privacy policy</FooterLink>
                <a className="focus-ring inline-flex items-center gap-1.5 rounded" href="mailto:hello@brainpower.blog"><Mail size={14} /> Email us</a>
              </nav>
            </div>
            <p className="border-t border-[var(--line)] py-4 text-center text-xs text-[var(--muted)]">© {new Date().getFullYear()} BrainPower. All rights reserved.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
