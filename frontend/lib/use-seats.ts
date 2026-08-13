"use client";

import { useEffect, useState } from "react";
import { DEFAULT_EVENT_ID } from "./event-data";
import { API_BASE } from "./api-base";

export type SeatAvailability = {
  seats_total: number | null;
  seats_confirmed: number;
  seats_remaining: number | null;
};

export function useSeats(eventId: string = DEFAULT_EVENT_ID) {
  const [seats, setSeats] = useState<SeatAvailability | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!eventId) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    fetch(`${API_BASE}/api/events/${encodeURIComponent(eventId)}/seats`, {
      cache: "no-store",
    })
      .then(async (res) => {
        if (!res.ok) throw new Error(`Seats fetch failed: ${res.status}`);
        return res.json();
      })
      .then((payload) => {
        if (cancelled) return;
        const data = payload?.data as SeatAvailability | undefined;
        if (data) {
          setSeats({
            seats_total: data.seats_total ?? null,
            seats_confirmed: data.seats_confirmed ?? 0,
            seats_remaining: data.seats_remaining ?? null,
          });
        }
      })
      .catch((err) => {
        console.warn("Failed to fetch seat availability:", err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [eventId]);

  const soldOut =
    seats?.seats_remaining != null && seats.seats_remaining <= 0;

  return { seats, loading, soldOut };
}
