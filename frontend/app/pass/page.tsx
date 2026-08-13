import { getEvent, DEFAULT_EVENT_ID } from "@/lib/event-data";
import { HeaderTab } from "@/components/HeaderTab";
import { Header } from "@/components/Header";
import { PassAtmosphere } from "@/components/PassAtmosphere";
import { EntryPass } from "@/components/EntryPass";
import { PassActions } from "@/components/PassActions";

// The ticket card (booking-specific QR) is fetched client-side once the LINE
// profile is available, but the surrounding event details are the same for
// every visitor — so they're statically generated (SSG) like the other pages.
export default async function ViewPassPage() {
  const event = await getEvent(DEFAULT_EVENT_ID);
  const when = event.infoCards.find((card) => card.label === "When");
  const where = event.infoCards.find((card) => card.label === "Where");
  const venue = where ? `${where.primary}, ${where.secondary}` : event.venue;

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-background text-foreground">
      <PassAtmosphere />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col">
        <HeaderTab />
        <Header />

        <div className="flex flex-1 flex-col items-center px-6 pb-36 pt-8">
          <EntryPass
            eventTitle={event.title}
            venue={venue}
            timeLabel={when?.secondary ?? ""}
            mapHref="https://www.google.com"
          />
        </div>

        <div className="fixed bottom-0 left-1/2 z-20 w-full max-w-md -translate-x-1/2 border-t border-white/5 bg-black/25 px-6 pb-6 pt-4 backdrop-blur-3xl">
          <PassActions
            eventTitle={event.title}
            venue={venue}
            dateLabel={when?.primary}
            timeLabel={when?.secondary}
            bannerUrl={event.bannerUrl}
            mapHref={where?.href}
          />
        </div>
      </div>
    </main>
  );
}
