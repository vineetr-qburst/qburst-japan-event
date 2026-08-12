import { getEvent, DEFAULT_EVENT_ID } from "@/lib/event-data";
import { HeaderTab } from "@/components/HeaderTab";
import { EventAtmosphere } from "@/components/EventAtmosphere";
import { EventDetailHeader } from "@/components/EventDetailHeader";
import { AcceptInvitation } from "./AcceptInvitation";
import { EventContent, EventInfoCard } from "./EventContent";
import { EventComingSoon } from "./EventComingSoon";

// Agenda and speaker content is the same for every visitor, so it's
// statically generated (SSG) — optionally add ISR by passing
// `next: { revalidate: N }` to the underlying fetch in getEvent().
export default async function EventPage() {
  const event = await getEvent(DEFAULT_EVENT_ID);

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-background text-foreground">

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col">
        {/* <EventDetailHeader /> */}
        <HeaderTab />

        <div className="flex flex-1 flex-col gap-10 px-6 pb-36 pt-8">
          <section className="flex flex-col gap-6">
            <div className="flex flex-col gap-3.5">
              {/* Title: Figma 24/36 → text-2xl / leading-9 */}
              <h2 className="text-2xl font-semibold leading-9 text-foreground">
                {event.title}
              </h2>
              <p className="max-w-[333px] text-xs font-light leading-5 text-foreground-secondary">
                {event.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {event.infoCards.map((card) => (
                <EventInfoCard
                  key={card.label}
                  label={card.label}
                  primary={card.primary}
                  secondary={card.secondary}
                  href={card.href}
                />
              ))}
            </div>
          </section>

          {event.agenda.length === 0 && event.speakers.length === 0 ? (
            <EventComingSoon />
          ) : (
            <EventContent agenda={event.agenda} speakers={event.speakers} />
          )}
        </div>

        <AcceptInvitation />
      </div>
    </main>
  );
}
