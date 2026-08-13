"use client";

import { useEffect, useState } from "react";
import { useLiff } from "./liff-provider";
import { DEFAULT_EVENT_ID } from "./event-data";

export type Ticket = {
  qrValue: string;
  seat: string;
  name: string;
};

interface TicketStatus {
  loading: boolean;
  ticket: Ticket | null;
  error: string | null;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "";

/** Fetches the logged-in LINE user's booking QR for the entry/home pass cards from Strapi backend. */
export function useTicket(eventId: string = DEFAULT_EVENT_ID): TicketStatus {
  const { ready, sessionToken, profile, attendee } = useLiff();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!ready) return;
    if (!profile?.userId) {
      setLoading(false);
      setError("Log in with LINE to view your pass.");
      return;
    }
    if (!API_BASE) {
      setLoading(false);
      setError("Backend URL not configured (NEXT_PUBLIC_API_URL).");
      return;
    }

    const jwt = sessionToken || (typeof window !== "undefined" ? localStorage.getItem("strapi_attendee_jwt") : null);
    if (!jwt) {
      setLoading(false);
      setError("Session token unavailable. Please log in.");
      return;
    }

    let cancelled = false;

    fetch(`${API_BASE}/api/events/${encodeURIComponent(eventId)}/rsvp`, {
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("No booking found for this account.");
        return res.json();
      })
      .then((payload) => {
        if (cancelled) return;
        const userEvent = payload?.data;
        if (!userEvent || userEvent.user_response !== "yes" || !userEvent.pass_token) {
          setError("No active pass found. Please confirm your seat.");
          setTicket(null);
        } else {
          setTicket({
            qrValue: userEvent.pass_token,
            seat: userEvent.seat_number || "Reserved",
            name: attendee?.name || profile.displayName || "Attendee",
          });
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Something went wrong");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [ready, sessionToken, profile?.userId, attendee?.name, eventId]);

  return { loading, ticket, error };
}
