"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLiff } from "@/lib/liff-provider";
import { TicketPass } from "@/components/TicketPass";
import { DEFAULT_EVENT_ID } from "@/lib/event-data";
import { API_BASE } from "@/lib/api-base";
import { useSeats } from "@/lib/use-seats";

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
        {required && <span className="text-red-500"> *</span>}
      </label>
      <input
        id={id}
        required={required}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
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
  const { ready, loggedIn, profile, sessionToken, attendee } = useLiff();
  const router = useRouter();
  const { seats, soldOut } = useSeats();

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [title, setTitle] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  // Prefill from Strapi attendee profile or LINE profile
  useEffect(() => {
    if (ready) {
      if (attendee?.name) setName(attendee.name);
      else if (profile?.displayName) setName(profile.displayName);

      if (attendee?.company) setCompany(attendee.company);
      if (attendee?.profession) setTitle(attendee.profession);
      if (attendee?.email) setEmail(attendee.email);
    }
  }, [ready, loggedIn, profile, attendee]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (soldOut) {
      setError("This event is fully booked.");
      return;
    }

    const jwt = sessionToken || (typeof window !== "undefined" ? localStorage.getItem("strapi_attendee_jwt") : null);
    if (!jwt) {
      setError("Please log in with LINE to confirm your seat.");
      return;
    }

    setSubmitting(true);
    try {
      // 1. Update attendee profile in Strapi
      await fetch(`${API_BASE}/api/me`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${jwt}`,
        },
        body: JSON.stringify({
          name,
          company,
          profession: title,
          email,
        }),
      });

      // 2. Submit RSVP in Strapi
      const rsvpRes = await fetch(`${API_BASE}/api/events/${encodeURIComponent(DEFAULT_EVENT_ID)}/booking`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${jwt}`,
        },
        body: JSON.stringify({
          response: "yes",
        }),
      });

      const payload = await rsvpRes.json().catch(() => ({}));
      if (!rsvpRes.ok) {
        throw new Error(payload.error?.message || payload.error || "Failed to confirm RSVP");
      }

      if (typeof window !== "undefined") {
        if (profile?.userId) {
          localStorage.setItem("liff_id", profile.userId);
        }
        localStorage.setItem("booking_status", "true");
        if (payload?.data) {
          localStorage.setItem("booking_data", JSON.stringify(payload.data));
        }
      }

      setConfirmed(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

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
          disabled={submitting || soldOut}
          className="relative flex h-12 w-full items-center justify-center rounded-full border border-white/30 bg-white text-base font-medium leading-relaxed text-background transition disabled:cursor-not-allowed disabled:opacity-50"
        >
          {soldOut ? "Fully booked" : submitting ? "Confirming…" : "Confirm"}
        </button>
        {seats?.seats_remaining != null && seats.seats_total != null && (
          <p className="mt-3 text-center text-xs font-light tracking-wide text-foreground">
            {seats.seats_remaining} of {seats.seats_total} seats left
          </p>
        )}
      </div>
    </>
  );
}
