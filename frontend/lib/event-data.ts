import { EventData } from "./types";

// In a real app this would call your CMS/API. Because the response is the
// same for every visitor, it's safe to fetch it at build time (SSG) and
// revalidate periodically (ISR) rather than fetching per-request.
export async function getEvent(eventId: string): Promise<EventData> {
  // Simulate network latency of a CMS call.
  // Swap this for: await fetch(`${process.env.CMS_URL}/events/${eventId}`, { next: { revalidate: 3600 } })
  return {
    id: eventId,
    title: "QBurst Product Summit 2026",
    description:
      "A half-day summit bringing together product, engineering and design leaders to talk about what's next.",
    date: "2026-09-18T09:00:00+09:00",
    venue: "Grand Hall, Tokyo International Forum",
    bannerUrl: "/banner.jpg",
    agenda: [
      { id: "a1", time: "09:00", title: "Registration & Coffee" },
      { id: "a2", time: "09:30", title: "Opening Keynote", speakerId: "s1" },
      { id: "a3", time: "10:30", title: "Panel: Scaling Product Teams", speakerId: "s2" },
      { id: "a4", time: "12:00", title: "Lunch" },
      { id: "a5", time: "13:00", title: "Workshops", speakerId: "s3" },
      { id: "a6", time: "16:00", title: "Closing & Networking" },
    ],
    speakers: [
      { id: "s1", name: "Aiko Tanaka", title: "VP Product", photoUrl: "/speakers/s1.jpg" },
      { id: "s2", name: "Ravi Menon", title: "Head of Engineering", photoUrl: "/speakers/s2.jpg" },
      { id: "s3", name: "Emi Sato", title: "Design Lead", photoUrl: "/speakers/s3.jpg" },
    ],
  };
}

export const DEFAULT_EVENT_ID = "qburst-summit-2026";
