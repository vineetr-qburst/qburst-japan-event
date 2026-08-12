"use client";

import Link from "next/link";
import { useBookingStatus } from "@/lib/use-booking-status";
import { useLiff } from "@/lib/liff-provider";
import { Button } from "@/components/Button";

export function HomeActions() {
  const { ready } = useLiff();
  const { loading, booked } = useBookingStatus();

  if (!ready || loading) {
    return (
      <div className="mt-8 space-y-3">
        <div className="h-12 w-full animate-pulse rounded-full bg-neutral-200" />
      </div>
    );
  }

  if (!booked) {
    return (
      <div className="mt-8">
        <Link href="/event">
          <Button>View Invitation</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-3">
      <Link href="/event">
        <Button variant="secondary">Agenda</Button>
      </Link>
      <Link href="/pass">
        <Button>View Pass</Button>
      </Link>
    </div>
  );
}
