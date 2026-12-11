"use client";

import React, { useState } from "react";
import { Check, Share2 } from "lucide-react";

export function ShareButton({
  label,
  copiedLabel,
  title,
  text,
  url,
}: {
  label: string;
  copiedLabel: string;
  title: string;
  text: string;
  url: string;
}) {
  const [copied, setCopied] = useState(false);

  const copyFallback = (value: string) => {
    const field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    try {
      document.execCommand("copy");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt(title, value);
    }
    document.body.removeChild(field);
  };

  const handleShare = async () => {
    const absolute = new URL(url, window.location.origin).toString();

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text, url: absolute });
        return;
      } catch {
        // share sheet dismissed, fall through to copying the link
      }
    }

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(absolute);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
        return;
      } catch {
        copyFallback(absolute);
        return;
      }
    }

    copyFallback(absolute);
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-2 rounded-xl border border-ink-300 bg-white px-4 py-3 text-sm font-semibold text-ink-700 transition-colors hover:border-accent-500/50 hover:text-[#182E48] dark:border-ink-800 dark:bg-ink-900 dark:text-ink-200 dark:hover:border-accent-400/50 dark:hover:text-accent-400"
    >
      {copied ? (
        <Check className="h-4 w-4 text-accent-600 dark:text-accent-400" aria-hidden="true" />
      ) : (
        <Share2 className="h-4 w-4" aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
