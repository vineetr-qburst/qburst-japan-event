"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLiff } from "@/lib/liff-provider";
import { TicketPass } from "@/components/TicketPass";

const backIcon = "/confirm/icon-back.svg";

const FORM_ID = "confirm-seat-form";

type FormFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
};

function FormField({
  label,
  value,
  onChange,
  type = "text",
  required = true,
}: FormFieldProps) {
  const id = useId();

  return (
    <div className="flex w-full flex-col gap-2">
      <label
        htmlFor={id}
        className="text-xs font-normal leading-5 text-white/45"
      >
        {label}
        {/* Figma asterisk #D62828 — no matching token, nearest accent is red-500 */}
        {required && <span className="text-red-500"> *</span>}
      </label>
      <input
        id={id}
        required={required}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        // Figma bg #131313 / blur 37px / radius 10 → white/[0.08] overlay, backdrop-blur-2xl, rounded-xl
        className="w-full rounded-xl bg-white/[0.08] px-4 py-3.5 text-sm font-normal leading-relaxed text-foreground-secondary outline-none backdrop-blur-2xl placeholder:text-white/30"
      />
    </div>
  );
}

type ConfirmContentProps = {
  eventTitle: string;
  venue: string;
  dateLabel: string;
  timeLabel: string;
  mapHref?: string;
};

export function ConfirmContent({
  eventTitle,
  venue,
  dateLabel,
  timeLabel,
  mapHref,
}: ConfirmContentProps) {
  const { ready, loggedIn, profile } = useLiff();
  const router = useRouter();

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [title, setTitle] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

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

    const apiBase = process.env.NEXT_PUBLIC_API_URL ?? "";
    if (!apiBase) {
      setError("Backend URL not configured — cannot submit booking (NEXT_PUBLIC_API_URL).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${apiBase}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lineUserId: profile.userId,
          name,
          email,
          company,
          title,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Something went wrong");
      }

      setConfirmed(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  // Figma node 5142:18116 — once the seat is confirmed, swap the form for
  // the "Entry Pass" ticket instead of routing away immediately.
  if (confirmed) {
    return (
      <>
        <div className="flex flex-1 flex-col items-center px-6 pb-36 pt-8">
          <TicketPass
            variant="entry"
            eventTitle={eventTitle}
            venue={venue}
            dateLabel={dateLabel}
            timeLabel={timeLabel}
            mapHref={mapHref}
          />
        </div>

        <div className="fixed bottom-0 left-1/2 z-20 w-full max-w-md -translate-x-1/2 border-t border-white/5 bg-black/25 px-6 pb-6 pt-4 backdrop-blur-3xl">
          <Link
            href="/"
            className="relative flex h-12 w-full items-center justify-center rounded-full border border-white/30 bg-white text-base font-medium leading-relaxed text-background"
          >
            Done
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="flex flex-1 flex-col gap-6 px-6 pb-36 pt-8">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex w-fit items-center gap-1"
        >
          <span className="relative size-6 shrink-0 overflow-hidden">
            <img
              src={backIcon}
              alt=""
              className="absolute inset-0 size-full max-w-none"
            />
          </span>
          <span className="text-sm font-normal leading-relaxed text-foreground-secondary">
            Back
          </span>
        </button>

        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-3.5">
            <h1 className="text-2xl font-semibold leading-9 text-foreground">
              Confirm your seat
            </h1>
            <p className="max-w-[333px] text-xs font-light leading-5 text-foreground-secondary">
              One RSVP covers the full evening. Details are pre-filled from
              your LINE profile and invitation.
            </p>
          </div>

          <form
            id={FORM_ID}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
          >
            <FormField label="Name" value={name} onChange={setName} />
            <FormField
              label="Company"
              value={company}
              onChange={setCompany}
            />
            <FormField label="Title" value={title} onChange={setTitle} />
            <FormField
              label="Email From Invite"
              type="email"
              value={email}
              onChange={setEmail}
            />

            {error && <p className="text-sm text-red-500">{error}</p>}
          </form>
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 z-20 w-full max-w-md -translate-x-1/2 border-t border-white/5 bg-black/25 px-6 pb-6 pt-4 backdrop-blur-3xl">
        <button
          type="submit"
          form={FORM_ID}
          disabled={submitting}
          className="relative flex h-12 w-full items-center justify-center rounded-full border border-white/30 bg-white text-base font-medium leading-relaxed text-background transition disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Confirming…" : "Confirm"}
        </button>
      </div>
    </>
  );
}
