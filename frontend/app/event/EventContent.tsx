"use client";

import { useState } from "react";
import type { AgendaItem, Speaker, SpeakerAvatar } from "@/lib/types";

const starIcon = "/event/star.svg";
const externalLinkIcon = "/event/external-link.svg";
const timelineConnector = "/event/timeline-connector.svg";
const timelineConnectorEnd = "/event/timeline-connector-end.svg";

type Tab = "agenda" | "speakers";

type EventContentProps = {
  agenda: AgendaItem[];
  speakers: Speaker[];
};

function SpeakerAvatarView({ avatar }: { avatar: SpeakerAvatar }) {
  if (avatar.kind === "image") {
    return (
      <span className="relative size-10 shrink-0 overflow-hidden rounded-lg">
        <img
          src={avatar.src}
          alt=""
          className="absolute inset-0 size-full max-w-none"
        />
      </span>
    );
  }

  return (
    <span
      className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-dashed border-white/10 bg-white/[0.04]"
      aria-hidden
    >
      {/* Figma initials ~16.4px → text-base (16) */}
      <span className="text-base font-bold leading-none text-white/50">
        {avatar.text}
      </span>
    </span>
  );
}

export function EventContent({ agenda, speakers }: EventContentProps) {
  const [tab, setTab] = useState<Tab>("agenda");

  return (
    <div className="flex w-full flex-col gap-6">
      <div
        role="tablist"
        aria-label="Event sections"
        className="flex h-10 w-full gap-0.5 rounded-full border border-white/10 bg-white/5 p-0.5 backdrop-blur-2xl"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "agenda"}
          onClick={() => setTab("agenda")}
          className={
            tab === "agenda"
              ? "flex h-9 flex-1 items-center justify-center rounded-full bg-white px-3 text-sm font-medium leading-snug text-background"
              : "flex h-9 flex-1 items-center justify-center rounded-full px-3 text-sm font-normal leading-snug text-foreground-secondary"
          }
        >
          Agenda
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "speakers"}
          onClick={() => setTab("speakers")}
          className={
            tab === "speakers"
              ? "flex h-9 flex-1 items-center justify-center rounded-full bg-white px-3 text-sm font-medium leading-snug text-background"
              : "flex h-9 flex-1 items-center justify-center rounded-full px-3 text-sm font-normal leading-snug text-foreground-secondary"
          }
        >
          Speakers
        </button>
      </div>

      {tab === "agenda" ? (
        <ol className="flex w-full flex-col gap-4">
          {agenda.map((item, index) => {
            const isLast = index === agenda.length - 1;
            return (
              <li
                key={item.id}
                className="flex w-full items-start justify-between gap-1"
              >
                <div className="flex w-10 shrink-0 flex-col text-xs">
                  <span className="font-medium leading-snug text-foreground-secondary">
                    {item.time}
                  </span>
                  {item.duration && (
                    // Figma Grey/500 #737373 — no matching token (project grey-500 is translucent white)
                    <span className="font-normal leading-4 text-white/45">
                      {item.duration}
                    </span>
                  )}
                </div>

                {/* Figma connector 125/103px tall — keep explicit for timeline rhythm */}
                <div
                  className={`relative w-5 shrink-0 overflow-hidden ${isLast ? "h-[103px]" : "h-[125px]"}`}
                >
                  <img
                    src={isLast ? timelineConnectorEnd : timelineConnector}
                    alt=""
                    className="absolute inset-0 size-full max-w-none"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-3.5 rounded-xl bg-white/[0.09] p-3 backdrop-blur-2xl">
                  {item.tag && (
                    // Figma Grey/400 #a3a3a3 → text-white/65
                    <span className="inline-flex w-fit items-center justify-center rounded-full border border-white/15 px-1.5 text-xs font-normal leading-snug text-white/65">
                      {item.tag}
                    </span>
                  )}
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium leading-snug text-foreground-secondary">
                      {item.title}
                    </p>
                    {item.description && (
                      <p className="text-xs font-normal leading-5 text-white/45">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        // Figma list gap 10 → gap-2.5; card radius 10 → rounded-xl (12)
        <ul className="flex w-full flex-col gap-2.5">
          {speakers.map((speaker) => (
            <li
              key={speaker.id}
              className="flex w-full items-center gap-3.5 rounded-xl bg-white/[0.09] px-4 py-3 backdrop-blur-2xl"
            >
              <SpeakerAvatarView avatar={speaker.avatar} />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="text-sm font-medium leading-snug text-foreground-secondary">
                  {speaker.name}
                </p>
                {/* Figma Grey/500 #737373 — no matching token (project grey-500 is translucent white) */}
                <p className="text-xs font-normal leading-5 text-white/45">
                  {speaker.title}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

type InfoCardProps = {
  label: string;
  primary: string;
  secondary: string;
  href?: string;
};

export function EventInfoCard({
  label,
  primary,
  secondary,
  href,
}: InfoCardProps) {
  const body = (
    <>
      <div className="flex w-full items-start justify-between">
        <div className="flex items-center gap-1.5">
          <span className="relative size-2 shrink-0 overflow-hidden">
            <img
              src={starIcon}
              alt=""
              className="absolute inset-0 size-full max-w-none"
            />
          </span>
          <span className="text-xs font-normal leading-snug text-white/70">
            {label}
          </span>
        </div>
        {href && (
          <span className="relative size-5 shrink-0 overflow-hidden">
            <img
              src={externalLinkIcon}
              alt=""
              className="absolute inset-0 size-full max-w-none"
            />
          </span>
        )}
      </div>
      <div className="flex flex-col text-xs">
        <span className="font-medium leading-snug text-foreground-secondary">
          {primary}
        </span>
        <span className="font-normal leading-snug text-white/45">{secondary}</span>
      </div>
    </>
  );

  // Figma height 101 / radius 10 → h-28 (112) / rounded-xl (12)
  const className =
    "flex gap-2 w-full flex-col items-start justify-between rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-2xl";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        aria-label={`${label}: ${primary}`}
      >
        {body}
      </a>
    );
  }

  return <div className={className}>{body}</div>;
}
