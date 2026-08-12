"use client";

import { useState } from "react";
import Link from "next/link";
import { useLiff } from "@/lib/liff-provider";

type PassActionsProps = {
  shareText: string;
};

export function PassActions({ shareText }: PassActionsProps) {
  const { ready, loggedIn } = useLiff();
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function handleSend() {
    setStatus(null);
    setSending(true);
    try {
      const liff = (await import("@line/liff")).default;
      if (liff.isApiAvailable("shareTargetPicker")) {
        await liff.shareTargetPicker([{ type: "text", text: shareText }]);
      } else {
        throw new Error("Sharing isn't available in this browser.");
      }
    } catch (err) {
      setStatus(
        err instanceof Error ? err.message : "Couldn't send the pass. Try again.",
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="flex w-full flex-col items-start gap-4">
      <button
        type="button"
        onClick={handleSend}
        disabled={!ready || !loggedIn || sending}
        className="relative flex h-12 w-full items-center justify-center rounded-full border border-white/30 bg-white text-base font-medium leading-relaxed text-background transition disabled:cursor-not-allowed disabled:opacity-50"
      >
        {sending ? "Sending…" : "Send pass to my LINE chat"}
      </button>
      <Link
        href="/event"
        className="relative flex h-12 w-full items-center justify-center rounded-full border border-white/30 bg-transparent text-base font-medium leading-relaxed text-foreground"
      >
        View Event Details
      </Link>
      {status && (
        <p className="w-full text-center text-xs text-red-500">{status}</p>
      )}
    </div>
  );
}
