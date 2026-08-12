"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLiff } from "@/lib/liff-provider";
import { Button } from "@/components/Button";

export default function ConfirmSeatPage() {
  const { ready, loggedIn, profile, login } = useLiff();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Prefill from the LINE profile once LIFF is ready and the user is logged in.
  useEffect(() => {
    if (ready && loggedIn && profile) {
      setName((prev) => prev || profile.displayName);
    }
  }, [ready, loggedIn, profile]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!profile?.userId) {
      setError("Please log in with LINE to confirm your seat.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lineUserId: profile.userId, name, email, phone }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Something went wrong");
      }

      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  if (ready && !loggedIn) {
    return (
      <main className="flex flex-col items-center px-6 py-16 text-center">
        <p className="text-sm text-neutral-600">
          Log in with LINE to confirm your seat.
        </p>
        <div className="mt-6 w-full">
          <Button onClick={login}>Log in with LINE</Button>
        </div>
      </main>
    );
  }

  return (
    <main className="px-6 py-10">
      <h1 className="text-xl font-bold">Confirm your seat</h1>
      <p className="mt-1 text-sm text-neutral-500">
        {loggedIn ? "We've pre-filled what we can from your LINE profile." : "Enter your details below."}
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="text-xs font-medium text-neutral-600">Name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-neutral-600">Email</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-neutral-600">Phone</label>
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <Button type="submit" disabled={submitting}>
          {submitting ? "Confirming…" : "Confirm"}
        </Button>
      </form>
    </main>
  );
}
