import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About BrainPower",
  description: "BrainPower is an independent digital publication for practical answers, careful reporting, and useful guides.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-4xl py-12 sm:py-20">
      <p className="eyebrow">The publication</p>
      <h1 className="editorial-title mt-4 max-w-3xl text-5xl font-bold leading-[1.02] tracking-[-0.05em] sm:text-7xl">
        Useful knowledge. Clear standards. No noise.
      </h1>
      <p className="mt-7 max-w-2xl text-xl leading-8 text-[var(--muted)]">
        BrainPower is an independent digital publication for people who want a straight answer and a sensible next step.
      </p>
      <div className="about-grid mt-12 grid gap-8 md:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="prose prose-lg max-w-none">
          <h2>What we publish</h2>
          <p>Our guides cover technology, AI, earning online, gaming, and the practical problems that interrupt an ordinary day. We explain what to do, why it may work, what can go wrong, and when a task is better left to a qualified professional.</p>
          <h2>Our editorial standards</h2>
          <p>We start with the reader&apos;s actual question. Instructions should be specific enough to follow, claims should be proportionate to the evidence, and limitations should appear where they matter—not hidden at the end. When advice depends on a device, version, location, or account, we say so.</p>
          <p>We prefer official documentation and primary sources for changing product details. We distinguish a useful suggestion from a guarantee, and we do not present generated text as proof. AI can help organize information; the editorial team remains responsible for what we publish.</p>
          <h2>Corrections and updates</h2>
          <p>Tools, rules, and interfaces change. We review guides when a meaningful update affects their accuracy or usefulness. If you spot a mistake or an unclear step, tell us what you found and where; we will investigate and correct it when warranted.</p>
          <h2>Useful, not overconfident</h2>
          <p>BrainPower provides general information, not financial, legal, medical, or other professional advice. Important decisions depend on your circumstances. Check current requirements and consult a qualified professional when the stakes call for it.</p>
          <h2>Talk to the editors</h2>
          <p>Send a correction, question, or idea for a guide through our <Link href="/contact">contact page</Link>. Specific feedback helps us make the next version better.</p>
        </div>
        <aside className="standards-card">
          <p className="eyebrow">The BrainPower test</p>
          <ul className="mt-4 space-y-4 text-sm leading-6">
            <li><strong>Clear:</strong> Can a reader tell what to do next?</li>
            <li><strong>Grounded:</strong> Can changing claims be checked against a reliable source?</li>
            <li><strong>Honest:</strong> Are tradeoffs, limits, and risks visible?</li>
            <li><strong>Useful:</strong> Does the advice solve a real problem without unnecessary steps?</li>
          </ul>
        </aside>
      </div>
    </article>
  );
}
