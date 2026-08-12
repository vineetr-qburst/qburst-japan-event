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
    setLoading(true);
    try {
      const res = await fetch(
        `/api/booking-status?userId=${encodeURIComponent(profile.userId)}`,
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
