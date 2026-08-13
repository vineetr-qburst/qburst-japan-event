"use client";

import Link from "next/link";
import { useBookingStatus } from "@/lib/use-booking-status";
import { useSeats } from "@/lib/use-seats";

export function AcceptInvitation() {
  const { cacheReady, booked } = useBookingStatus();
  const { seats, soldOut } = useSeats();

  if (!cacheReady || booked) return null;

  return (
    <div className="fixed bottom-0 left-1/2 z-20 w-full max-w-md -translate-x-1/2 border-t border-white/5 bg-black/25 px-6 pb-6 pt-4 backdrop-blur-3xl">
      {soldOut ? (
        <span className="relative flex h-12 w-full items-center justify-center rounded-full border border-white/30 bg-white/20 text-base font-medium text-foreground">
          Fully booked
        </span>
      ) : (
        <Link
          href="/confirm"
          className="relative flex h-12 w-full items-center justify-center rounded-full border border-white/30 bg-white text-base font-medium leading-relaxed text-background"
        >
          Accept Invitation
        </Link>
      )}
      {seats?.seats_remaining != null && seats.seats_total != null && (
        <p className="mt-3 text-center text-xs font-light tracking-wide text-foreground">
          {seats.seats_remaining} of {seats.seats_total} seats left
        </p>
      )}
    </div>
  );
}
