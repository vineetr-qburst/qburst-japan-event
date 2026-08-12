"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { useLiff } from "@/lib/liff-provider";

interface Ticket {
  qrValue: string;
  seat: string;
  name: string;
}

export default function ViewPassPage() {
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

    fetch(`/api/ticket?userId=${encodeURIComponent(profile.userId)}`, {
      cache: "no-store",
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("No booking found for this account.");
        return res.json();
      })
      .then(setTicket)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [ready, profile?.userId]);

  return (
    <main className="flex flex-col items-center px-6 py-16 text-center">
      <h1 className="text-xl font-bold">Your Pass</h1>

      {loading && (
        <div className="mt-10 h-56 w-56 animate-pulse rounded-2xl bg-neutral-200" />
      )}

      {!loading && error && (
        <p className="mt-10 text-sm text-red-600">{error}</p>
      )}

      {!loading && ticket && (
        <div className="mt-10 rounded-2xl border border-neutral-200 p-6">
          <QRCodeSVG value={ticket.qrValue} size={200} />
          <p className="mt-4 text-sm font-medium">{ticket.name}</p>
          <p className="text-xs text-neutral-500">Seat {ticket.seat}</p>
        </div>
      )}
    </main>
  );
}
