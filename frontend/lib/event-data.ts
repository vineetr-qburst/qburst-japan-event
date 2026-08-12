import { EventData } from "./types";

// In a real app this would call your CMS/API. Because the response is the
// same for every visitor, it's safe to fetch it at build time (SSG) and
// revalidate periodically (ISR) rather than fetching per-request.
export async function getEvent(eventId: string): Promise<EventData> {
  // Simulate network latency of a CMS call.
  // Swap this for: await fetch(`${process.env.CMS_URL}/events/${eventId}`, { next: { revalidate: 3600 } })
  return {
    id: eventId,
    title: "Building the AI- Powered Connected Experience",
    description:
      "An invitation-only evening for IT leaders: two partner sessions on where AI actually changes the roadmap, a moderated panel, then open networking.",
    date: "2026-10-02T17:00:00+09:00",
    endTime: "21:00",
    venue: "Kioicho, Chiyoda-ku · Tokyo · Floor31",
    bannerUrl: "/banner.jpg",
    infoCards: [
      {
        label: "When",
        primary: "Thursday, 2 October",
        secondary: "17:00 - 21:00 JST",
      },
      {
        label: "Where",
        primary: "Kioicho, Chiyoda-ku",
        secondary: "Tokyo · Floor31",
        href: "https://maps.google.com/?q=Kioicho+Chiyoda-ku+Tokyo",
      },
      {
        label: "Room",
        primary: "60 seats",
        secondary: "IT Directors and above",
      },
      {
        label: "Dress",
        primary: "Business",
        secondary: "Pass required at door",
      },
    ],
    agenda: [
      {
        id: "a1",
        time: "17:00",
        duration: "35 min",
        tag: "Partner Session",
        title: "Reception & QR check-in",
        description:
          "What QBurst has learned building AI-led products and LINE Mini Apps.",
      },
      {
        id: "a2",
        time: "17:30",
        duration: "40 min",
        tag: "Partner Session",
        title: "AI in the messaging layer",
        description:
          "How conversational surfaces absorb the work that used to need an app.",
        speakerId: "s1",
      },
      {
        id: "a3",
        time: "18:10",
        duration: "48 min",
        tag: "Partner Session",
        title: "Shipping next-gen experiences",
        description:
          "What QBurst has learned building AI-led products and LINE Mini Apps.",
        speakerId: "s2",
      },
      {
        id: "a4",
        time: "18:50",
        duration: "50 min",
        tag: "Panel",
        title: "The next-gen digital experience",
        description: "Panel • scroll for networking session.",
        speakerId: "s3",
      },
    ],
    speakers: [
      {
        id: "s1",
        name: "Speaker TBC",
        title: "LY Corporation • session lead",
        avatar: { kind: "image", src: "/event/ly-favicon.png" },
      },
      {
        id: "s2",
        name: "Speaker TBC",
        title: "QBurst • session lead",
        avatar: { kind: "image", src: "/event/qburst-favicon.png" },
      },
      {
        id: "s3",
        name: "Moderator TBC",
        title: "LY Corporation • session lead",
        avatar: { kind: "initials", text: "M" },
      },
      {
        id: "s4",
        name: "4 panellists TBC",
        title: "LY Corporation • session lead",
        avatar: { kind: "initials", text: "4P" },
      },
    ],
  };
}

export const DEFAULT_EVENT_ID = "qburst-summit-2026";
