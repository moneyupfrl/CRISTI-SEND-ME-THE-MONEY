import type { Metadata } from "next";
import { Mail, MessageSquareText } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact BrainPower",
  description: "Contact the BrainPower editorial team with questions, corrections, or article suggestions.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-3xl py-16 sm:py-24">
      <p className="eyebrow">Contact</p>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Let&apos;s talk.</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">A correction, a question, a useful topic we should cover? Notes from readers help make BrainPower better.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <a className="focus-ring rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 transition hover:border-[var(--accent)]" href="mailto:hello@brainpower.blog">
          <Mail className="text-[var(--accent)]" size={22} />
          <h2 className="mt-4 font-bold">Email the editors</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">For corrections, partnerships, or general questions.</p>
          <span className="mt-4 inline-block text-sm font-semibold text-[var(--accent)]">hello@brainpower.blog</span>
        </a>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <MessageSquareText className="text-[var(--accent)]" size={22} />
          <h2 className="mt-4 font-bold">Suggest a guide</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">Tell us what you are trying to figure out and what you have already tried. We read every suggestion and use them to plan future explainers.</p>
        </div>
      </div>
      <p className="mt-8 text-sm text-[var(--muted)]">We aim to reply to editorial messages within a few business days. Please do not include passwords, payment details, or other sensitive information in email.</p>
    </article>
  );
}
