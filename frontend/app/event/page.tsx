import { getEvent, DEFAULT_EVENT_ID } from "@/lib/event-data";
import { AcceptInvitation } from "./AcceptInvitation";

// Agenda and speaker content is the same for every visitor, so it's
// statically generated (SSG) — optionally add ISR by passing
// `next: { revalidate: N }` to the underlying fetch in getEvent().
export default async function EventPage() {
  const event = await getEvent(DEFAULT_EVENT_ID);
  const speakerById = Object.fromEntries(event.speakers.map((s) => [s.id, s]));

  return (
    <main className="px-6 py-10">
      <h1 className="text-xl font-bold">{event.title}</h1>
      <p className="mt-1 text-sm text-neutral-500">{event.venue}</p>

      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
          Agenda
        </h2>
        <ol className="mt-3 space-y-4">
          {event.agenda.map((item) => (
            <li key={item.id} className="flex gap-4 border-l-2 border-green-600 pl-4">
              <span className="w-14 shrink-0 text-sm font-medium text-neutral-500">
                {item.time}
              </span>
              <div>
                <p className="text-sm font-medium">{item.title}</p>
                {item.speakerId && speakerById[item.speakerId] && (
                  <p className="text-xs text-neutral-500">
                    {speakerById[item.speakerId].name} · {speakerById[item.speakerId].title}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
          Speakers
        </h2>
        <div className="mt-3 grid grid-cols-3 gap-4">
          {event.speakers.map((speaker) => (
            <div key={speaker.id} className="text-center">
              <img
                src={speaker.photoUrl}
                alt={speaker.name}
                className="mx-auto h-16 w-16 rounded-full bg-neutral-200 object-cover"
              />
              <p className="mt-2 text-xs font-medium">{speaker.name}</p>
              <p className="text-[11px] text-neutral-500">{speaker.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Client-side: hidden if the user already booked */}
      <AcceptInvitation />
    </main>
  );
}
