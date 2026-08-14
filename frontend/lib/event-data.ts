import { EventData, AgendaItem, Speaker } from "./types";

export const DEFAULT_EVENT_ID = process.env.NEXT_PUBLIC_EVENT_ID ?? "";

const formatEventTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Tokyo",
  });
};

const FALLBACK_EVENT: EventData = {
  id: DEFAULT_EVENT_ID,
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

const EVENT_POPULATE = [
  "populate[banner_image]=true",
  "populate[event_address]=true",
  "populate[event_agenda]=true",
  "populate[event_speakers][populate][speaker][populate][0]=image",
  "populate[event_speakers][populate][speaker_type]=true",
].join("&");

const isStaticExport =
  (process.env.NEXT_OUTPUT ??
    (process.env.NODE_ENV === "production" ? "export" : undefined)) === "export";

function publicMediaUrl(url: string | undefined, publicBase: string): string | undefined {
  if (!url) return undefined;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  const path = url.startsWith("/") ? url : `/${url}`;
  return `${publicBase}${path}`;
}

/**
 * Fetches one event by NEXT_PUBLIC_EVENT_ID (Strapi documentId).
 */
export async function getEvent(
  eventId: string = DEFAULT_EVENT_ID,
): Promise<EventData> {
  const apiBase = (
    process.env.STRAPI_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    ""
  ).replace(/\/$/, "");
  const publicBase = (process.env.NEXT_PUBLIC_API_URL || apiBase).replace(
    /\/$/,
    "",
  );

  if (!apiBase || !eventId) {
    if (!eventId) {
      console.warn("NEXT_PUBLIC_EVENT_ID is not set; using fallback event.");
    }
    return FALLBACK_EVENT;
  }

  try {
    const res = await fetch(
      `${apiBase}/api/events/${encodeURIComponent(eventId)}?${EVENT_POPULATE}`,
      isStaticExport ? { cache: "force-cache" } : { cache: "no-store" },
    );

    if (!res.ok) {
      console.warn(
        `Strapi event fetch returned ${res.status}, using fallback event.`,
      );
      return FALLBACK_EVENT;
    }

    const payload = await res.json();
    const data = payload?.data;

    if (!data) {
      return FALLBACK_EVENT;
    }

    const dateStr = data.event_date_time || FALLBACK_EVENT.date;
    const formattedDate = new Date(dateStr);
    const dateFormattedStr = formattedDate.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      timeZone: "Asia/Tokyo",
    });

    const addr = data.event_address;
    const venueStr = addr
      ? `${addr.address_1 || "Kioicho, Chiyoda-ku"} · ${addr.address_2 || "Tokyo · Floor31"}`
      : FALLBACK_EVENT.venue;

    const agendaItems: AgendaItem[] = Array.isArray(data.event_agenda)
      ? data.event_agenda.map(
          (item: {
            documentId?: string;
            id?: string | number;
            start_time?: string;
            duration_minutes?: number;
            tag?: string;
            title?: string;
            description?: string;
          }) => ({
            id: item.documentId || String(item.id),
            time: item.start_time ? item.start_time.slice(0, 5) : "17:00",
            duration: item.duration_minutes
              ? `${item.duration_minutes} min`
              : undefined,
            tag: item.tag || undefined,
            title: item.title || "Session",
            description: item.description || undefined,
          }),
        )
      : FALLBACK_EVENT.agenda;

    const speakerItems: Speaker[] = Array.isArray(data.event_speakers)
      ? data.event_speakers.map(
          (es: {
            speaker?: {
              documentId?: string;
              id?: string | number;
              name?: string;
              description?: string;
              company?: string;
              image?: { url?: string };
            };
            speaker_type?: { name?: string };
          }) => {
            const spk = es.speaker || {};
            const name = spk.name || "Speaker TBC";
            const title =
              spk.description ||
              (spk.company
                ? `${spk.company} • ${es.speaker_type?.name || "Session"}`
                : "Session Lead");

            let avatar: Speaker["avatar"] = {
              kind: "initials",
              text: name.charAt(0) || "S",
            };
            const imageUrl = publicMediaUrl(spk.image?.url, publicBase);
            if (imageUrl) {
              avatar = { kind: "image", src: imageUrl };
            } else if (spk.company?.toLowerCase().includes("ly")) {
              avatar = { kind: "image", src: "/event/ly-favicon.png" };
            } else if (spk.company?.toLowerCase().includes("qburst")) {
              avatar = { kind: "image", src: "/event/qburst-favicon.png" };
            }

            return {
              id: spk.documentId || String(spk.id || Math.random()),
              name,
              title,
              avatar,
            };
          },
        )
      : FALLBACK_EVENT.speakers;

    return {
      id: data.documentId || eventId,
      title: data.name || FALLBACK_EVENT.title,
      description: data.description || FALLBACK_EVENT.description,
      date: dateStr,
      venue: venueStr,
      bannerUrl: publicMediaUrl(data.banner_image?.url, publicBase) || FALLBACK_EVENT.bannerUrl,
      infoCards: [
        {
          label: "When",
          primary: dateFormattedStr,
          secondary: dateStr ? `${formatEventTime(dateStr)} JST` : undefined,
        },
        {
          label: "Where",
          primary: addr?.address_1 || "Kioicho, Chiyoda-ku",
          secondary: addr?.address_2 || "Tokyo · Floor31",
          href:
            addr?.map_link ||
            "https://maps.google.com/?q=Kioicho+Chiyoda-ku+Tokyo",
        },
        {
          label: "Room",
          primary: `${data.seats_total ?? 60} seats`,
          secondary: data.room_name || "IT Directors and above",
        },
        {
          label: "Dress",
          primary: data.dress_code || "Business",
          secondary: "Pass required at door",
        },
      ],
      agenda: agendaItems,
      speakers: speakerItems,
    };
  } catch (err) {
    console.warn("Failed to fetch event details from Strapi:", err);
    return FALLBACK_EVENT;
  }
}
