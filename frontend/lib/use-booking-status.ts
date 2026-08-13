"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { useLiff } from "./liff-provider";
import { DEFAULT_EVENT_ID } from "./event-data";
import { API_BASE } from "./api-base";

interface StrapiUserEvent {
  documentId?: string;
  user_response?: string;
  attendance_status?: string;
  seat_number?: string;
  pass_token?: string;
}

interface BookingStatus {
  cacheReady: boolean;
  loading: boolean;
  booked: boolean;
  booking: StrapiUserEvent | null;
  refetch: () => void;
}

export function useBookingStatus(eventId: string = DEFAULT_EVENT_ID): BookingStatus {
  const { ready, sessionToken, profile, bookedFromCache } = useLiff();
  const [cacheReady, setCacheReady] = useState(false);
  const [booked, setBooked] = useState(false);
  const [booking, setBooking] = useState<StrapiUserEvent | null>(null);

  useLayoutEffect(() => {
    setBooked(localStorage.getItem("booking_status") === "true");
    const saved = localStorage.getItem("booking_data");
    if (saved) {
      try {
        setBooking(JSON.parse(saved));
      } catch {
        setBooking(null);
      }
    }
    setCacheReady(true);
  }, []);

  useEffect(() => {
    if (bookedFromCache === null) return;
    setBooked(bookedFromCache);
  }, [bookedFromCache]);

  const fetchStatus = useCallback(async () => {
    if (!profile?.userId) return;

    localStorage.setItem("liff_id", profile.userId);

    const jwt = sessionToken || localStorage.getItem("strapi_attendee_jwt");
    if (!jwt) return;

    try {
      const res = await fetch(
        `${API_BASE}/api/events/${encodeURIComponent(eventId)}/booking`,
        {
          cache: "no-store",
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      if (!res.ok) return;

      const payload = await res.json();
      const data: StrapiUserEvent | null = payload?.data ?? null;
      const isBooked = data?.user_response === "yes";
      setBooked(isBooked);
      setBooking(data);
      localStorage.setItem("booking_status", isBooked ? "true" : "false");
      if (data) {
        localStorage.setItem("booking_data", JSON.stringify(data));
      } else {
        localStorage.removeItem("booking_data");
      }
    } catch (e) {
      console.warn("Failed to fetch RSVP status from Strapi:", e);
    }
  }, [profile?.userId, sessionToken, eventId]);

  useEffect(() => {
    if (!ready) return;
    fetchStatus();
  }, [ready, fetchStatus]);

  return { cacheReady, loading: false, booked, booking, refetch: fetchStatus };
}
