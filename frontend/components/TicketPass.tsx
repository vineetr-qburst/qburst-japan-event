"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { useLiff } from "@/lib/liff-provider";

const ticketCard = "/pass/ticket-card.svg";
const entryPassTag = "/pass/entry-pass-tag.svg";
const glowEllipse7 = "/pass/glow-ellipse-7.svg";
const qrLogoBadge = "/pass/qr-logo-badge.svg";
const dividerIcon = "/home/divider.svg";
const externalLinkIcon = "/event/external-link.svg";

type Ticket = {
  qrValue: string;
  seat: string;
  name: string;
};

export type TicketPassVariant = "entry" | "home";

type TicketPassProps = {
  /**
   * "entry" — Figma node 5142:18116, shown once registration is confirmed:
   *   ribbon reads "Entry Pass", and the card adds the event title plus a
   *   "View on Map" link.
   * "home" (default) — Figma node 5142:17608, shown from the home page's
   *   "View Pass" action: ribbon reads "Your Pass" with scan instructions.
   */
  variant?: TicketPassVariant;
  venue: string;
  timeLabel: string;
  /** Required for the "entry" variant. */
  eventTitle?: string;
  /** Required for the "entry" variant, e.g. "01 Oct 2026". */
  dateLabel?: string;
  /** Optional — renders the "View on Map" link for the "entry" variant. */
  mapHref?: string;
};

// Figma scales the whole QR block up ~1.22x for the "entry" variant (a 200px
// box vs the 164px box used for "home"); the glow inset scales with it.
const QR_LAYOUT = {
  home: {
    box: 164,
    code: 146,
    logo: 20,
    glow: { width: 132, height: 144, left: 14, top: 11 },
  },
  entry: {
    box: 200,
    code: 182,
    logo: 24,
    glow: { width: 161, height: 176, left: 17, top: 13 },
  },
} as const;

export function TicketPass({
  variant = "home",
  venue,
  timeLabel,
  eventTitle,
  dateLabel,
  mapHref,
}: TicketPassProps) {
  const { ready, profile } = useLiff();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isEntry = variant === "entry";
  console.log("isEntry", isEntry);
  const qr = QR_LAYOUT[variant];

  useEffect(() => {
    if (!ready) return;
    if (!profile?.userId) {
      setLoading(false);
      setError("Log in with LINE to view your pass.");
      return;
    }

    const apiBase = process.env.NEXT_PUBLIC_API_URL ?? "";
    if (!apiBase) {
      setLoading(false);
      setError("Backend URL not configured (NEXT_PUBLIC_API_URL).");
      return;
    }

    let cancelled = false;

    fetch(`${apiBase}/ticket?userId=${encodeURIComponent(profile.userId)}`, {
      cache: "no-store",
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("No booking found for this account.");
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setTicket(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Something went wrong");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [ready, profile?.userId]);

  return (
    <div
      className={`relative w-full`}
      data-testid="ticket-pass"
    >
      {/* Figma "Rectangle 5" — glass card shape, kept as an image since the blurred backdrop + gradient border aren't reproducible with Tailwind alone */}
      <img
        src={ticketCard}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 size-full"
      />

      <div
        className={`relative flex flex-col items-center gap-6 ${isEntry ? "pb-10" : "pb-8"}`}
      >
        {/* Ribbon sits flush with the card's rounded top edge */}
        <div className="relative flex h-[33px] w-[174px] shrink-0 items-center justify-center">
          <img src={entryPassTag} alt="" aria-hidden className="absolute inset-0 size-full" />
          <span className="relative text-xs font-medium leading-[22px] text-white">
            {isEntry ? "Entry Pass" : "Your Pass"}
          </span>
        </div>

        <div
          className={`flex flex-col items-center ${isEntry ? "w-[248px] gap-6" : "w-[287px] gap-4"}`}
        >
          <h2 className="w-full text-center text-lg font-semibold leading-[1.42] text-foreground">
            {isEntry ? eventTitle : "Scan at entrance for entry"}
          </h2>

          <div
            className="relative flex shrink-0 items-center justify-center"
            style={{ width: qr.box, height: qr.box }}
          >
            {/* Soft glow behind the QR code */}
            <div
              aria-hidden
              className="pointer-events-none absolute -z-10 -rotate-90"
              style={{
                left: qr.glow.left,
                top: qr.glow.top,
                width: qr.glow.width,
                height: qr.glow.height,
              }}
            >
              <img src={glowEllipse7} alt="" className="size-full max-w-none" />
            </div>

            {loading ? (
              <div className="size-full animate-pulse rounded-2xl border border-white/30 bg-white/10" />
            ) : error || !ticket ? (
              <div className="flex size-full flex-col items-center justify-center gap-1 rounded-2xl border border-white/30 bg-white/5 p-4 text-center">
                <p className="text-xs font-normal leading-5 text-red-500">
                  {error ?? "Pass unavailable"}
                </p>
              </div>
            ) : (
              // Figma radius 15.865/19.353 → nearest token rounded-2xl (16) for both variants
              <div className="flex items-center justify-center rounded-2xl border border-white bg-white p-2">
                <QRCodeSVG
                  value={ticket.qrValue}
                  size={qr.code}
                  level="H"
                  bgColor="#ffffff"
                  fgColor="#000000"
                  imageSettings={{
                    src: qrLogoBadge,
                    height: qr.logo,
                    width: qr.logo,
                    excavate: true,
                  }}
                />
              </div>
            )}
          </div>

          {isEntry ? (
            <div className="flex w-[207px] flex-col items-center gap-6">
              <div className="flex w-full flex-col items-center gap-2">
                <p className="text-center text-xs font-normal leading-[22px] text-foreground-secondary">
                  {venue}
                </p>
                <div className="flex items-center gap-2">
                  {dateLabel && (
                    <p className="text-xs font-normal leading-[22px] text-foreground-secondary">
                      {dateLabel}
                    </p>
                  )}
                  {dateLabel && (
                    <img src={dividerIcon} alt="" aria-hidden className="h-3.5 w-px" />
                  )}
                  <p className="text-xs font-normal leading-[22px] text-foreground-secondary">
                    {timeLabel}
                  </p>
                </div>
              </div>

              {mapHref && (
                <a
                  href={mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-0.5 text-xs font-medium leading-[22px]"
                >
                  {/* Figma link color #0091F2 — no matching token in the palette */}
                  <span className="text-[#0091f2] underline">View on Map</span>
                  <img src={externalLinkIcon} alt="" aria-hidden className="size-5" />
                </a>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <p className="text-center text-xs font-normal leading-[22px] text-foreground-secondary">
                {timeLabel}
              </p>
              <p className="text-center text-xs font-normal leading-[22px] text-foreground-secondary">
                {venue}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
