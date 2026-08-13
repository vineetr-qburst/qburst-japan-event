"use client";

import { useCallback, useEffect, useState } from "react";
import { useLiff } from "./liff-provider";
import { DEFAULT_EVENT_ID } from "./event-data";

interface StrapiUserEvent {
  documentId?: string;
  user_response?: string;
  attendance_status?: string;
  seat_number?: string;
  pass_token?: string;
}

interface BookingStatus {
  loading: boolean;
  booked: boolean;
  booking: StrapiUserEvent | null;
  refetch: () => void;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "";

export function useBookingStatus(eventId: string = DEFAULT_EVENT_ID): BookingStatus {
  const { ready, sessionToken, profile } = useLiff();
  const [loading, setLoading] = useState(true);
  const [booked, setBooked] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("booking_status") === "true";
    }
    return false;
  });
  const [booking, setBooking] = useState<StrapiUserEvent | null>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("booking_data");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return null;
        }
      }
    }
    return null;
  });

  const fetchStatus = useCallback(async () => {
    if (!profile?.userId) {
      setLoading(false);
      return;
    }

    if (typeof window !== "undefined" && profile.userId) {
      localStorage.setItem("liff_id", profile.userId);
    }

    if (!API_BASE) {
      console.warn("NEXT_PUBLIC_API_URL is not set; booking status unavailable.");
      setLoading(false);
      return;
    }

    const jwt = sessionToken || (typeof window !== "undefined" ? localStorage.getItem("strapi_attendee_jwt") : null);
    if (!jwt) {
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `${API_BASE}/api/events/${encodeURIComponent(eventId)}/rsvp`,
        {
          cache: "no-store",
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      if (res.ok) {
        const payload = await res.json();
        const data: StrapiUserEvent | null = payload?.data ?? null;
        const isBooked = data?.user_response === "yes";
        setBooked(isBooked);
        setBooking(data);

        if (typeof window !== "undefined") {
          localStorage.setItem("booking_status", isBooked ? "true" : "false");
          if (data) {
            localStorage.setItem("booking_data", JSON.stringify(data));
          } else {
            localStorage.removeItem("booking_data");
          }
        }
      } else {
        setBooked(false);
        setBooking(null);
        if (typeof window !== "undefined") {
          localStorage.setItem("booking_status", "false");
          localStorage.removeItem("booking_data");
        }
      }
    } catch (e) {
      console.warn("Failed to fetch RSVP status from Strapi:", e);
    } finally {
      setLoading(false);
    }
  }, [profile?.userId, sessionToken, eventId]);

  useEffect(() => {
    if (!ready) return;
    fetchStatus();
  }, [ready, fetchStatus]);

  return { loading, booked, booking, refetch: fetchStatus };
}
