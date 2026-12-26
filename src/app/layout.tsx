import type { Metadata } from "next";
import Link from "next/link";
import { BrainCircuit, Mail } from "lucide-react";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Ideas for a smarter everyday`,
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
        <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-5 sm:px-8">
          <header className="flex items-center justify-between border-b border-[var(--line)] py-5">
            <Link aria-label="BrainPower home" className="focus-ring flex items-center gap-2.5 rounded-lg" href="/">
              <span className="grid size-10 place-items-center rounded-xl bg-[var(--accent)] text-white">
                <BrainCircuit aria-hidden="true" size={23} />
              </span>
              <span className="text-xl font-extrabold tracking-tight">Brain<span className="text-[var(--accent)]">Power</span></span>
            </Link>
            <nav aria-label="Main navigation" className="flex items-center gap-5 text-sm font-medium text-[var(--muted)] sm:gap-8">
              <Link className="focus-ring rounded" href="/#latest-heading">Articles</Link>
              <Link className="focus-ring rounded" href="/about">About</Link>
              <Link className="focus-ring rounded" href="/contact">Contact</Link>
            </nav>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="mt-20 border-t border-[var(--line)] py-9">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Link className="text-lg font-extrabold tracking-tight" href="/">Brain<span className="text-[var(--accent)]">Power</span></Link>
                <p className="mt-1 text-sm text-[var(--muted)]">Curious minds. Clear answers. Useful ideas.</p>
              </div>
              <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--muted)]">
                <FooterLink href="/about">About</FooterLink>
                <FooterLink href="/contact">Contact</FooterLink>
                <FooterLink href="/privacy-policy">Privacy policy</FooterLink>
                <a className="focus-ring inline-flex items-center gap-1.5 rounded" href="mailto:hello@brainpower.blog"><Mail size={14} /> Email us</a>
              </nav>
            </div>
            <p className="mt-7 text-xs text-[var(--muted)]">© {new Date().getFullYear()} BrainPower. All rights reserved.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
