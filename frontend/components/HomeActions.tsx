"use client";

import Link from "next/link";
import { useBookingStatus } from "@/lib/use-booking-status";
import { useSeats } from "@/lib/use-seats";

type HomeActionsProps = {
  /** When provided, "View Pass" triggers this instead of navigating to /pass. */
  onViewPass?: () => void;
};

export function HomeActions({ onViewPass }: HomeActionsProps = {}) {
  const { cacheReady, booked } = useBookingStatus();
  const { seats, soldOut } = useSeats();

  if (!cacheReady) {
    return (
      <div className="fixed bottom-0 left-1/2 z-20 w-full max-w-md -translate-x-1/2 border-t border-white/5 bg-black/25 px-6 py-4 backdrop-blur-3xl">
        <div className="h-12" />
      </div>
    );
  }

  if (booked) {
    return (
      <div className="fixed bottom-0 left-1/2 z-20 w-full max-w-md -translate-x-1/2 border-t border-white/5 bg-black/25 px-6 py-4 backdrop-blur-3xl">
        <div className="flex w-full gap-3.5">
          <Link
            href="/event"
            className="flex h-12 flex-1 items-center justify-center rounded-full border border-white/30 bg-transparent text-base font-medium text-foreground"
          >
            Agenda
          </Link>
          {onViewPass ? (
            <button
              type="button"
              onClick={onViewPass}
              className="flex h-12 flex-1 items-center justify-center rounded-full border border-white/30 bg-white text-base font-medium text-background"
            >
              View Pass
            </button>
          ) : (
            <Link
              href="/pass"
              className="flex h-12 flex-1 items-center justify-center rounded-full border border-white/30 bg-white text-base font-medium text-background"
            >
              View Pass
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-1/2 z-20 w-full max-w-md -translate-x-1/2 border-t border-white/5 bg-black/25 px-6 py-4 backdrop-blur-3xl">
      <div className="flex flex-col items-center gap-4">
        {soldOut ? (
          <span className="relative flex h-12 w-full items-center justify-center rounded-full border border-white/30 bg-white/20 text-base font-medium text-foreground">
            Fully booked
          </span>
        ) : (
          <Link
            href="/event"
            className="relative flex h-12 w-full items-center justify-center rounded-full border border-white/30 bg-white text-base font-medium text-background"
          >
            Open Invitation
          </Link>
        )}
        <p className="text-center text-xs font-light tracking-wide text-foreground">
          {seats?.seats_remaining != null && seats.seats_total != null
            ? `${seats.seats_remaining} of ${seats.seats_total} seats left · Invite-only`
            : "Invite-only"}
        </p>
      </div>
    </div>
  );
}
