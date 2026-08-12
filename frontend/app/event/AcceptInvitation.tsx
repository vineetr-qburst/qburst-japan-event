"use client";

import Link from "next/link";
import { useBookingStatus } from "@/lib/use-booking-status";
import { useLiff } from "@/lib/liff-provider";

export function AcceptInvitation() {
  const { ready } = useLiff();
  const { loading, booked } = useBookingStatus();

  if (!ready || loading) {
    return (
      <div className="fixed bottom-0 left-1/2 z-20 w-full max-w-md -translate-x-1/2 border-t border-white/5 bg-black/25 px-6 pb-6 pt-4 backdrop-blur-3xl">
        <div className="h-12 w-full animate-pulse rounded-full bg-white/20" />
      </div>
    );
  }

  // Already booked: this page is being viewed as "Agenda" from home,
  // so the accept button is hidden entirely.
  if (booked) return null;

  return (
    <div className="fixed bottom-0 left-1/2 z-20 w-full max-w-md -translate-x-1/2 border-t border-white/5 bg-black/25 px-6 pb-6 pt-4 backdrop-blur-3xl">
      <Link
        href="/confirm"
        className="relative flex h-12 w-full items-center justify-center rounded-full border border-white/30 bg-white text-base font-medium leading-relaxed text-background"
      >
        Accept Invitation
      </Link>
    </div>
  );
}
