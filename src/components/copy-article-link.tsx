"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyArticleLink({ url }: { url: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copyArticleLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <span className="inline-flex items-center gap-1.5">
      <button
        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--line)] bg-white px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
        onClick={copyArticleLink}
        type="button"
      >
        {status === "copied" ? (
          <Check aria-hidden="true" size={14} />
        ) : (
          <Copy aria-hidden="true" size={14} />
        )}
        {status === "copied" ? "Copied" : "Copy Article Link"}
      </button>
      <span aria-live="polite" className="sr-only">
        {status === "copied" ? "Article link copied." : status === "failed" ? "Could not copy the article link." : ""}
      </span>
    </span>
  );
}
