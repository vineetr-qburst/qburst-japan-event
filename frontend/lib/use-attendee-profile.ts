"use client";

import { useCallback, useEffect, useState } from "react";
import { useLiff, type AttendeeProfile } from "./liff-provider";

interface AttendeeProfileStatus {
  loading: boolean;
  attendee: AttendeeProfile | null;
  error: string | null;
  refetch: () => void;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "";

/**
 * Reads the logged-in attendee from `GET /api/me`. The login exchange already
 * hands back a profile, but it goes stale once the confirm form saves changes,
 * so screens that display the profile refetch it.
 */
export function useAttendeeProfile(): AttendeeProfileStatus {
  const { ready, sessionToken, attendee: sessionAttendee } = useLiff();
  const [attendee, setAttendee] = useState<AttendeeProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    if (!API_BASE) {
      console.warn("NEXT_PUBLIC_API_URL is not set; profile unavailable.");
      setLoading(false);
      return;
    }

    const jwt =
      sessionToken ||
      (typeof window !== "undefined"
        ? localStorage.getItem("strapi_attendee_jwt")
        : null);
    if (!jwt) {
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/me`, {
        cache: "no-store",
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });

      if (!res.ok) {
        throw new Error(`Profile request failed with ${res.status}`);
      }

      const payload = await res.json();
      setAttendee((payload?.data as AttendeeProfile) ?? null);
      setError(null);
    } catch (e) {
      console.warn("Failed to fetch attendee profile from Strapi:", e);
      setError(e instanceof Error ? e.message : "Failed to load profile");
    } finally {
      setLoading(false);
    }
  }, [sessionToken]);

  useEffect(() => {
    if (!ready) return;
    fetchProfile();
  }, [ready, fetchProfile]);

  return {
    loading,
    attendee: attendee ?? sessionAttendee,
    error,
    refetch: fetchProfile,
  };
}
