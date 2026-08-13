"use client";

import { useCallback, useEffect, useState } from "react";
import { useLiff } from "./liff-provider";
import { Booking } from "./types";

interface BookingStatus {
  loading: boolean;
  booked: boolean;
  booking: Booking | null;
  refetch: () => void;
}

// Base URL of the NestJS / Strapi backend.
// Set NEXT_PUBLIC_API_URL in .env.local for local dev (e.g. http://localhost:3001)
// and in your hosting environment for production.
const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "";

export function useBookingStatus(): BookingStatus {
  const { ready, profile } = useLiff();
  const [loading, setLoading] = useState(true);
  const [booked, setBooked] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);

  const fetchStatus = useCallback(async () => {
    if (!profile?.userId) {
      setLoading(false);
      return;
    }
    if (!API_BASE) {
      // Backend URL not configured — degrade gracefully in static preview.
      console.warn(
        "NEXT_PUBLIC_API_URL is not set; booking status unavailable.",
      );
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `${API_BASE}/booking-status?userId=${encodeURIComponent(profile.userId)}`,
        { cache: "no-store" },
      );
      const data = await res.json();
      setBooked(Boolean(data.booked));
      setBooking(data.booking ?? null);
    } catch {
      setBooked(false);
      setBooking(null);
    } finally {
      setLoading(false);
    }
  }, [profile?.userId]);

  useEffect(() => {
    if (!ready) return;
    fetchStatus();
  }, [ready, fetchStatus]);

  return { loading, booked, booking, refetch: fetchStatus };
}
