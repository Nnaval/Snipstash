"use client";

import { useState } from "react";
import { Link2, Check } from "lucide-react";

export default function CopyProfileLinkButton({ userId }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const url = `${window.location.origin}/user/${userId}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API not available
    }
  }

  return (
    <button
      onClick={handleCopy}
      className="flex shrink-0 items-center gap-1.5 self-start rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground ring-1 ring-border/50 transition-all duration-200 hover:bg-muted hover:text-foreground"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-emerald-400" />
          Copied!
        </>
      ) : (
        <>
          <Link2 className="h-4 w-4" />
          Copy Profile Link
        </>
      )}
    </button>
  );
}
