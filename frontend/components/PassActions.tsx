"use client";

import { useState } from "react";
import Link from "next/link";
import type { Liff } from "@line/liff";
import { useLiff } from "@/lib/liff-provider";
import { buildPassFlexMessage, type PassFlexMessage } from "@/lib/pass-flex-message";

type PassActionsProps = {
  eventTitle: string;
  venue: string;
  dateLabel?: string;
  timeLabel?: string;
  bannerUrl?: string;
  mapHref?: string;
};

async function getPassUri(liff: Liff): Promise<string> {
  const passPage = `${window.location.origin}/pass`;
  try {
    return await liff.permanentLink.createUrlBy(passPage);
  } catch {
    try {
      return liff.permanentLink.createUrl();
    } catch {
      const liffId = liff.id ?? process.env.NEXT_PUBLIC_LIFF_ID;
      return liffId ? `https://liff.line.me/${liffId}/pass` : passPage;
    }
  }
}

const CHAT_CONTEXT_TYPES = ["utou", "group", "room"];

/**
 * `sendMessages` only works when the LIFF app is running inside an active
 * chat thread. Any other launch context (tab, rich menu, QR, etc.) has no
 * chat to deliver into, so fall back to `shareTargetPicker`, which lets the
 * user pick a destination chat themselves.
 */
async function dispatchPassMessage(liff: Liff, message: PassFlexMessage) {
  const context = liff.getContext();

  if (context && CHAT_CONTEXT_TYPES.includes(context.type)) {
    await liff.sendMessages([message]);
    return;
  }

  if (!liff.isApiAvailable("shareTargetPicker")) {
    throw new Error(
      "Sharing isn't available here. Please open this from a LINE chat.",
    );
  }

  const result = await liff.shareTargetPicker([message]);
  if (!result) {
    throw new Error("Pass wasn't sent — no chat was selected.");
  }
}

export function PassActions({
  eventTitle,
  venue,
  dateLabel,
  timeLabel,
  bannerUrl,
  mapHref,
}: PassActionsProps) {
  const { ready, loggedIn } = useLiff();
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function handleSend() {
    setStatus(null);
    setSending(true);
    try {
      const liff = (await import("@line/liff")).default;
      const message = buildPassFlexMessage({
        eventTitle,
        venue,
        dateLabel,
        timeLabel,
        bannerUrl,
        mapHref,
        passUri: await getPassUri(liff),
      });

      await dispatchPassMessage(liff, message);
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
