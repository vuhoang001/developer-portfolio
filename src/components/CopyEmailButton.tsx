"use client";

import { useState } from "react";

export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center rounded-full border border-cream/20 px-4 py-2 text-sm font-medium text-cream transition-colors hover:border-terracotta hover:text-terracotta focus-visible:border-terracotta focus-visible:text-terracotta motion-reduce:transition-none"
    >
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}
