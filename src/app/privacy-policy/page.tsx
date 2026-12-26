import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how BrainPower handles website data, cookies, analytics, and advertising.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl py-16 sm:py-24">
      <p className="eyebrow">Your privacy</p>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Privacy policy</h1>
      <p className="mt-4 text-sm text-[var(--muted)]">Last updated: December 26, 2026</p>
      <div className="prose prose-lg mt-8 max-w-none">
        <p>This policy explains what information may be processed when you visit BrainPower. The site is designed to provide articles without requiring an account.</p>
        <h2>Information and site operation</h2>
        <p>Our hosting provider may process standard technical information, such as a browser’s request, approximate network address, device and browser details, and timestamps, to deliver pages, protect the service, and troubleshoot errors. We do not ask readers to submit personal information to browse articles.</p>
        <h2>Cookies, analytics, and advertising</h2>
        <p>BrainPower may use essential technologies needed to operate the site. If analytics or advertising services are enabled, those providers may use cookies or similar technologies to measure visits, prevent abuse, or deliver and personalize ads, subject to their own policies and your applicable privacy choices. Third-party providers process information under their own terms. We will update this notice when services are added or changed.</p>
        <p>Browser settings can usually block or remove cookies. Some site or advertising features may not work as intended when cookies are disabled. Where required by law, we will provide appropriate consent and opt-out controls before using non-essential technologies.</p>
        <h2>Links to other websites</h2>
        <p>Articles may link to external websites. We do not control those sites’ content or privacy practices; review their policies before sharing information with them.</p>
        <h2>Data retention and your choices</h2>
        <p>Operational logs are retained only as long as reasonably necessary for security, reliability, and legal obligations. Depending on your location, you may have rights to access, correct, delete, or restrict certain personal information. To make a privacy request, contact <a href="mailto:hello@brainpower.blog">hello@brainpower.blog</a>.</p>
        <h2>Children and policy updates</h2>
        <p>BrainPower is intended for a general audience and is not designed to collect personal information from children. We may revise this policy as the site evolves; the date above identifies its latest update.</p>
        <h2>Contact</h2>
        <p>Privacy questions can be sent to <a href="mailto:hello@brainpower.blog">hello@brainpower.blog</a>.</p>
      </div>
    </article>
  );
}
