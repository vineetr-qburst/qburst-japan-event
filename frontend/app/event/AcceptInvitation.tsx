"use client";

import Link from "next/link";
import { useBookingStatus } from "@/lib/use-booking-status";
import { useLiff } from "@/lib/liff-provider";
import { Button } from "@/components/Button";

export function AcceptInvitation() {
  const { ready } = useLiff();
  const { loading, booked } = useBookingStatus();

  if (!ready || loading) {
    return <div className="mt-6 h-12 w-full animate-pulse rounded-full bg-neutral-200" />;
  }

  // Already booked: this page is being viewed as "Agenda" from home,
  // so the accept button is hidden entirely.
  if (booked) return null;

  return (
    <div className="mt-6">
      <Link href="/confirm">
        <Button>Accept Invitation</Button>
      </Link>
    </div>
  );
}
