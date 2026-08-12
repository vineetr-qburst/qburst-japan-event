import Link from "next/link";
import { getEvent, DEFAULT_EVENT_ID } from "@/lib/event-data";
import { HeaderTab } from "@/components/HeaderTab";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Calendar, LocateIcon } from "lucide-react";

const starIcon = "/star.svg";

const formatEventDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Tokyo",
  });
};

const formatEventTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Tokyo",
  });
};

export default async function HomePage() {
  const event = await getEvent(DEFAULT_EVENT_ID);

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#010101] text-white">
      <HeaderTab />
      <Header />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-md flex-col px-5 pb-8 pt-6">
        <div className="space-y-5">
          <div className="rounded-[32px] bg-white/5 p-5 backdrop-blur-sm">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-[12px]">
              <Image src={starIcon} alt="Star" width={12} height={12} />
              Invitation to
            </div>

            <div className="mt-6 space-y-4">
              <h1 className="text-[32px] font-medium text-[32px]/[44px]">
                Building the AI-
                <span className="block">Powered Connected Experience</span>
              </h1>
              <p className=" text-sm leading-6 text-white/70">
                AI, LINE MINI App, and Customer Engagement{" "}
                <span className="block">
                  Hosted by LY Corporation and QBurst.
                </span>
              </p>
            </div>
          </div>

          <div className="grid gap-3">
            <div className="flex items-center gap-3 rounded-[20px] border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-lg">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  {formatEventDate(event.date)}
                </p>
                <p className="text-xs text-white/60">
                  {formatEventTime(event.date)} JST
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-[20px] border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-lg">
                <LocateIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">{event.venue}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto px-4 py-6 flex flex-col items-center justify-center gap-4">
          <Link
            href="/event"
            className="block rounded-full bg-white px-6 py-4 text-center text-sm font-semibold text-[#100f0f] shadow-[0_20px_40px_rgba(255,255,255,0.16)]"
          >
            Open Invitation
          </Link>
          <p className="text-center text-[11px] text-white/70">
            Seat 032 of 60 · Invite-only
          </p>
        </div>
      </div>
    </main>
  );
}
