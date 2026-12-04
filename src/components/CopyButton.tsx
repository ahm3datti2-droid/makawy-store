"use client";

import { useState } from "react";

/** زر نسخ صغير — بينسخ النص ويعرض «تم النسخ ✓» ثانيتين. */
export default function CopyButton({
  text,
  label = "نسخ",
  className = "",
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // fallback للمتصفحات القديمة
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`rounded-full bg-burgundy px-3 py-1.5 text-xs font-extrabold text-white transition hover:bg-burgundy-dark ${className}`}
    >
      {copied ? "تم النسخ ✓" : label}
    </button>
  );
}
