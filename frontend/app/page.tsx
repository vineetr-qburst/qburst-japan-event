import Image from "next/image";
import { getEvent, DEFAULT_EVENT_ID } from "@/lib/event-data";
import { HeaderTab } from "@/components/HeaderTab";
import { Header } from "@/components/Header";
import { HomeAtmosphere } from "@/components/HomeAtmosphere";
import { HomeContent } from "@/components/HomeContent";
import { TicketPass } from "@/components/TicketPass";

const starIcon = "/star.svg";
const calendarIcon = "/home/icon-calendar.svg";
const clockIcon = "/home/icon-clock.svg";
const locationIcon = "/home/icon-location.svg";
const dividerIcon = "/home/divider.svg";

const formatEventDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Tokyo",
  });
};

const formatEventTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Tokyo",
  });
};

export default async function HomePage() {
  const event = await getEvent(DEFAULT_EVENT_ID);
  const eventDate = formatEventDate(event.date);
  const eventTime = `${formatEventTime(event.date)} JST`;
  const when = event.infoCards.find((card) => card.label === "When");
  const where = event.infoCards.find((card) => card.label === "Where");
  const passVenue = where ? `${where.primary}, ${where.secondary}` : event.venue;

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-background text-foreground">
      <HomeAtmosphere />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col">
        <HeaderTab />
        <Header />

        <div className="flex flex-1 flex-col px-6 pb-36 pt-24">
          {/* Chip — Figma corner-radius 32 / padding 12×4 */}
          <div className="inline-flex h-8 w-fit items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 backdrop-blur-sm">
            <Image src={starIcon} alt="" width={12} height={12} />
            <span className="text-xs leading-5 text-foreground">Invitation To</span>
          </div>

          <div className="mt-8 flex flex-col gap-4">
            {/* Title: Figma 32/44 → nearest text-3xl (30px) / leading-10 */}
            <h1 className="text-3xl font-medium leading-10 text-foreground">
              Building the AI- <span className="block">Powered Connected Experience</span> 
            </h1>
            <p className="text-xs font-light leading-6 text-foreground-secondary">
              AI, LINE MINI App, and Customer Engagement
              <br />
              Hosted by LY Corporation and QBurst.
            </p>
          </div>

          <HomeContent
            infoCards={
              <>
                {/* Info cards: Figma radius 10 → rounded-xl (12) */}
                <div className="flex items-center rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-2xl">
                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center gap-1">
                      <Image
                        src={calendarIcon}
                        alt=""
                        width={16}
                        height={16}
                        className="size-4"
                      />
                      <span className="text-xs leading-6 text-foreground-secondary whitespace-nowrap">
                        {eventDate}
                      </span>
                    </div>
                    <Image
                      src={dividerIcon}
                      alt=""
                      width={1}
                      height={14}
                      className="h-3.5 w-px"
                    />
                    <div className="flex items-center gap-1">
                      <Image
                        src={clockIcon}
                        alt=""
                        width={16}
                        height={16}
                        className="size-4"
                      />
                      <span className="text-xs leading-6 text-foreground-secondary whitespace-nowrap">
                        {eventTime}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-2xl">
                  <div className="flex items-center gap-2">
                    <Image
                      src={locationIcon}
                      alt=""
                      width={16}
                      height={16}
                      className="size-4 shrink-0"
                    />
                    <span className="text-xs leading-6 text-foreground-secondary">
                      {event.venue}
                    </span>
                  </div>
                </div>
              </>
            }
            ticket={
              <TicketPass venue={passVenue} timeLabel={when?.secondary ?? ""} />
            }
          />
        </div>
      </div>
    </main>
  );
}
