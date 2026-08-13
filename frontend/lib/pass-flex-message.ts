/**
 * LINE Flex Message for the entry pass.
 *
 * Flex cannot reproduce glassmorphism, SVG glows, or a live QR. Colors and
 * hierarchy match the app tokens: background #010101, ribbon red-500, white
 * pill CTA, secondary #D6D6D6.
 */

import type { Liff } from "@line/liff";

const BACKGROUND = "#010101";
const FOREGROUND = "#FFFFFF";
const FOREGROUND_SECONDARY = "#D6D6D6";
const RIBBON = "#FF0025";
const HAIRLINE = "#FFFFFF38";
const MAP_LINK = "#0091F2";

type LiffSendMessage = Parameters<Liff["sendMessages"]>[0][number];

export type PassFlexMessage = Extract<LiffSendMessage, { type: "flex" }>;

export type PassFlexContent = {
  eventTitle: string;
  venue: string;
  dateLabel?: string;
  timeLabel?: string;
  passUri: string;
  bannerUrl?: string;
  mapHref?: string;
};

function isHttpsImage(url: string | undefined): url is string {
  return !!url && /^https:\/\//i.test(url);
}

export function buildPassFlexMessage({
  eventTitle,
  venue,
  dateLabel,
  timeLabel,
  passUri,
  bannerUrl,
  mapHref,
}: PassFlexContent): PassFlexMessage {
  const whenLine = [dateLabel, timeLabel].filter(Boolean).join("  ·  ");
  const bodyContents: Record<string, unknown>[] = [
    {
      type: "text",
      text: eventTitle,
      wrap: true,
      maxLines: 3,
      weight: "bold",
      size: "lg",
      color: FOREGROUND,
      align: "center",
    },
    {
      type: "separator",
      color: HAIRLINE,
      margin: "xl",
    },
    {
      type: "text",
      text: venue,
      wrap: true,
      size: "xs",
      color: FOREGROUND_SECONDARY,
      align: "center",
      margin: "lg",
    },
  ];

  if (whenLine) {
    bodyContents.push({
      type: "text",
      text: whenLine,
      wrap: true,
      size: "xs",
      color: FOREGROUND_SECONDARY,
      align: "center",
      margin: "sm",
    });
  }

  const footerContents: Record<string, unknown>[] = [
    {
      type: "box",
      layout: "vertical",
      backgroundColor: FOREGROUND,
      cornerRadius: "24px",
      paddingAll: "14px",
      action: {
        type: "uri",
        label: "View your pass",
        uri: passUri,
      },
      contents: [
        {
          type: "text",
          text: "View your pass",
          align: "center",
          weight: "bold",
          size: "md",
          color: BACKGROUND,
        },
      ],
    },
  ];

  if (mapHref && /^https?:\/\//i.test(mapHref)) {
    footerContents.push({
      type: "text",
      text: "View on Map",
      size: "xs",
      color: MAP_LINK,
      align: "center",
      decoration: "underline",
      margin: "md",
      action: {
        type: "uri",
        label: "View on Map",
        uri: mapHref,
      },
    });
  }

  const bubble: Record<string, unknown> = {
    type: "bubble",
    size: "mega",
    styles: {
      header: { backgroundColor: RIBBON, separator: false },
      body: { backgroundColor: BACKGROUND, separator: false },
      footer: { backgroundColor: BACKGROUND, separator: false },
    },
    header: {
      type: "box",
      layout: "vertical",
      backgroundColor: RIBBON,
      paddingAll: "10px",
      contents: [
        {
          type: "text",
          text: "Entry Pass",
          weight: "bold",
          size: "sm",
          color: FOREGROUND,
          align: "center",
        },
      ],
    },
    body: {
      type: "box",
      layout: "vertical",
      backgroundColor: BACKGROUND,
      paddingAll: "24px",
      paddingBottom: "12px",
      contents: bodyContents,
    },
    footer: {
      type: "box",
      layout: "vertical",
      backgroundColor: BACKGROUND,
      paddingAll: "20px",
      paddingTop: "8px",
      contents: footerContents,
    },
  };

  if (isHttpsImage(bannerUrl)) {
    bubble.hero = {
      type: "image",
      url: bannerUrl,
      size: "full",
      aspectRatio: "20:13",
      aspectMode: "cover",
      action: {
        type: "uri",
        label: "View your pass",
        uri: passUri,
      },
    };
  }

  return {
    type: "flex",
    altText: `Your entry pass for ${eventTitle}`,
    contents: bubble,
  } as PassFlexMessage;
}
