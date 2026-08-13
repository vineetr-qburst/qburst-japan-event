"use client";

import { useEffect, useState } from "react";
import { useLiff } from "./liff-provider";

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

// Base URL of the NestJS / Strapi backend — must match use-booking-status.ts.
const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "";

/** Fetches the logged-in LINE user's booking QR for the entry/home pass cards. */
export function useTicket(): TicketStatus {
  const { ready, profile } = useLiff();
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

    let cancelled = false;

    fetch(`${API_BASE}/ticket?userId=${encodeURIComponent(profile.userId)}`, {
      cache: "no-store",
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("No booking found for this account.");
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setTicket(data);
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
  }, [ready, profile?.userId]);

  return { loading, ticket, error };
}
