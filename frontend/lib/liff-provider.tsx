"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import type { Liff } from "@line/liff";
import { LiffProfile } from "./types";
import { API_BASE } from "./api-base";

export interface AttendeeProfile {
  documentId?: string;
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  profession?: string;
}

interface LiffContextValue {
  ready: boolean;
  loggedIn: boolean;
  profile: LiffProfile | null;
  idToken: string | null;
  sessionToken: string | null;
  attendee: AttendeeProfile | null;
  bookedFromCache: boolean | null;
  error: string | null;
  login: () => void;
}

const LiffContext = createContext<LiffContextValue>({
  ready: false,
  loggedIn: false,
  profile: null,
  idToken: null,
  sessionToken: null,
  attendee: null,
  bookedFromCache: null,
  error: null,
  login: () => {},
});

let liffInitPromise: Promise<Liff> | null = null;

async function initLiff(liffId: string): Promise<Liff> {
  const liffModule = (await import("@line/liff")).default;
  if (!liffInitPromise) {
    liffInitPromise = liffModule.init({ liffId }).then(() => liffModule);
  }
  return liffInitPromise;
}

function readBookedFromCache() {
  return localStorage.getItem("booking_status") === "true";
}

export function LiffProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [profile, setProfile] = useState<LiffProfile | null>(null);
  const [idToken, setIdToken] = useState<string | null>(null);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [attendee, setAttendee] = useState<AttendeeProfile | null>(null);
  const [bookedFromCache, setBookedFromCache] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [liffInstance, setLiffInstance] = useState<Liff | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        const liffId = process.env.NEXT_PUBLIC_LIFF_ID;

        if (!liffId) {
          throw new Error(
            "NEXT_PUBLIC_LIFF_ID is not set. Add it to your .env.local."
          );
        }

        const liffModule = await initLiff(liffId);
        if (cancelled) return;

        setBookedFromCache(readBookedFromCache());
        setLiffInstance(liffModule);

        const isLoggedIn = liffModule.isLoggedIn();
        setLoggedIn(isLoggedIn);

        if (isLoggedIn) {
          const p = await liffModule.getProfile();
          
          if (cancelled) return;
          setProfile({
            userId: p.userId,
            displayName: p.displayName,
            pictureUrl: p.pictureUrl,
          });
          const rawIdToken = liffModule.getIDToken();
          setIdToken(rawIdToken);

          if (rawIdToken) {
            try {
              const res = await fetch(`${API_BASE}/api/auth/line-login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ idToken: rawIdToken }),
              });
              if (res.ok) {
                const data = await res.json();
                if (!cancelled) {
                  setSessionToken(data.token);
                  setAttendee(data.attendee);
                  if (data.token) {
                    localStorage.setItem("strapi_attendee_jwt", data.token);
                  }
                }
              } else {
                console.warn(
                  "Strapi LINE login failed:",
                  res.status,
                  await res.text(),
                );
              }
            } catch (e) {
              console.warn("Strapi LINE login token exchange error:", e);
            }
          }
        }

        setReady(true);
      } catch (err) {
        if (!cancelled) {
          setBookedFromCache(readBookedFromCache());
          setError(err instanceof Error ? err.message : "LIFF init failed");
          setReady(true);
        }
      }
    }

    init();
    return () => {
      cancelled = true;
    };
  }, []);

  function login() {
    liffInstance?.login();
  }

  return (
    <LiffContext.Provider
      value={{
        ready,
        loggedIn,
        profile,
        idToken,
        sessionToken,
        attendee,
        bookedFromCache,
        error,
        login,
      }}
    >
      {children}
    </LiffContext.Provider>
  );
}

export function useLiff() {
  return useContext(LiffContext);
}
