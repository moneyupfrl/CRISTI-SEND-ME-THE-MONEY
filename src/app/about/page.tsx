import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About BrainPower",
  description: "Meet BrainPower: clear, practical guides for technology, earning, gaming, and everyday questions.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl py-16 sm:py-24">
      <p className="eyebrow">About us</p>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Useful knowledge, without the noise.</h1>
      <div className="prose prose-lg mt-8 max-w-none">
        <p>BrainPower is an independent digital magazine for curious people who want to make better decisions and get more from their time online.</p>
        <h2>What you will find here</h2>
        <p>Our editors publish approachable explainers and step-by-step guides across AI and technology, making money, gaming, and practical how-to topics. We aim to answer the question you actually searched for, explain the tradeoffs, and give you a clear next step.</p>
        <h2>How we work</h2>
        <p>We value clarity, usefulness, and honest context. Recommendations should be understandable, instructions should be actionable, and readers should be able to judge when advice fits their situation. Tools and services change, so we review content and update details when it makes a meaningful difference.</p>
        <p>BrainPower is an informational publication, not financial, legal, or professional advice. Your circumstances matter: verify important details and consult a qualified professional when needed.</p>
        <h2>Get in touch</h2>
        <p>Have a correction, a question, or an idea for a guide? We would love to hear from you on our <Link href="/contact">contact page</Link>.</p>
      </div>
    </article>
  );
}
