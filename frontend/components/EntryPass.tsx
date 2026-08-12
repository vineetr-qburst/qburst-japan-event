"use client";

import { QRCodeSVG } from "qrcode.react";
import { useTicket } from "@/lib/use-ticket";

const cardShape = "/pass/entry-pass-card.svg";
const ribbonShape = "/pass/entry-pass-ribbon.svg";
const sideGlowLeft = "/pass/entry-pass-side-glow-left.svg";
const sideGlowRight = "/pass/entry-pass-side-glow-right.svg";
const qrGlow = "/pass/glow-ellipse-7.svg";
const qrLogoBadge = "/pass/qr-logo-badge.svg";
const dividerIcon = "/home/divider.svg";
const externalLinkIcon = "/event/external-link.svg";

type EntryPassProps = {
  eventTitle: string;
  venue: string;
  timeLabel: string;
  /** e.g. "01 Oct 2026". */
  dateLabel?: string;
  /** Renders the "View on Map" link when provided. */
  mapHref?: string;
};

// Figma node 5142:18116 — QR block is a 200px box with a 161x176 glow inset.
const QR_BOX = 200;
const QR_CODE_SIZE = 182;
const QR_LOGO_SIZE = 24;
const QR_GLOW = { width: 161, height: 176, left: 17, top: 13 };

/** The "Entry Pass" ticket shown once a booking is confirmed (pass page, confirm page). */
export function EntryPass({
  eventTitle,
  venue,
  timeLabel,
  dateLabel,
  mapHref,
}: EntryPassProps) {
  const { loading, ticket, error } = useTicket();

  return (
    <div className="relative mx-auto w-[332px]" data-testid="entry-pass">
      {/* Figma "Rectangle 5" (entry) — glass card shape with the notched bottom tab, kept
          as an image since the blurred backdrop + gradient border aren't reproducible with
          Tailwind alone. */}
      <img
        src={cardShape}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 size-full"
      />

      {/* Figma "Union" side textures — subtle gradient scallops flanking the ribbon. */}
      <img
        src={sideGlowLeft}
        alt=""
        aria-hidden
        className="absolute left-0 top-[1px] h-[137px] w-[157.483px] -scale-x-100"
      />
      <img
        src={sideGlowRight}
        alt=""
        aria-hidden
        className="absolute right-0 top-[1px] h-[137px] w-[157.483px] -scale-x-100"
      />

      <div className="relative flex flex-col items-center gap-6 pb-10">
        {/* Ribbon sits flush with the card's rounded top edge */}
        <div className="relative flex h-[33px] w-[174px] shrink-0 items-center justify-center">
          <img src={ribbonShape} alt="" aria-hidden className="absolute inset-0 size-full" />
          <span className="relative text-xs font-medium leading-[22px] text-white">
            Entry Pass
          </span>
        </div>

        <div className="flex w-[248px] flex-col items-center gap-6">
          <h2 className="w-full text-center text-lg font-semibold leading-[1.42] text-foreground">
            {eventTitle}
          </h2>

          <div
            className="relative flex shrink-0 items-center justify-center"
            style={{ width: QR_BOX, height: QR_BOX }}
          >
            {/* Soft glow behind the QR code */}
            <div
              aria-hidden
              className="pointer-events-none absolute -z-10 -rotate-90"
              style={{
                left: QR_GLOW.left,
                top: QR_GLOW.top,
                width: QR_GLOW.width,
                height: QR_GLOW.height,
              }}
            >
              <img src={qrGlow} alt="" className="size-full max-w-none" />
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
              // Figma radius 19.353 → nearest token rounded-2xl (16)
              <div className="flex items-center justify-center rounded-2xl border border-white bg-white p-2">
                <QRCodeSVG
                  value={ticket.qrValue}
                  size={QR_CODE_SIZE}
                  level="H"
                  bgColor="#ffffff"
                  fgColor="#000000"
                  imageSettings={{
                    src: qrLogoBadge,
                    height: QR_LOGO_SIZE,
                    width: QR_LOGO_SIZE,
                    excavate: true,
                  }}
                />
              </div>
            )}
          </div>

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
        </div>
      </div>
    </div>
  );
}
