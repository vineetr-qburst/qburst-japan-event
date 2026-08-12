import { getEvent, DEFAULT_EVENT_ID } from "@/lib/event-data";
import { HeaderTab } from "@/components/HeaderTab";
import { ConfirmAtmosphere } from "@/components/ConfirmAtmosphere";
import { ConfirmContent } from "./ConfirmContent";

const formatEventDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Tokyo",
  });
};

export default async function ConfirmSeatPage() {
  const event = await getEvent(DEFAULT_EVENT_ID);
  const when = event.infoCards.find((card) => card.label === "When");
  const where = event.infoCards.find((card) => card.label === "Where");
  const venue = where ? `${where.primary}, ${where.secondary}` : event.venue;

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-background text-foreground">
      <ConfirmAtmosphere />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col">
        <HeaderTab />

        <ConfirmContent
          eventTitle={event.title}
          venue={venue}
          dateLabel={formatEventDate(event.date)}
          timeLabel={when?.secondary ?? ""}
          mapHref={where?.href}
        />
      </div>
    </main>
  );
}
