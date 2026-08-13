import { getEvent, DEFAULT_EVENT_ID } from "@/lib/event-data";
import { ProfileAtmosphere } from "@/components/ProfileAtmosphere";
import { ProfileContent } from "./ProfileContent";

const formatEventDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Tokyo",
  });
};

export default async function ProfilePage() {
  const event = await getEvent(DEFAULT_EVENT_ID);
  const when = event.infoCards.find((card) => card.label === "When");

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-background text-foreground">
      <ProfileAtmosphere />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col">
        <ProfileContent
          eventTitle={event.title}
          dateLabel={formatEventDate(event.date)}
          timeLabel={when?.secondary ?? ""}
        />
      </div>
    </main>
  );
}
