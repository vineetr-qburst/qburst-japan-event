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
  error: null,
  login: () => {},
});

export function LiffProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [profile, setProfile] = useState<LiffProfile | null>(null);
  const [idToken, setIdToken] = useState<string | null>(null);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [attendee, setAttendee] = useState<AttendeeProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [liffInstance, setLiffInstance] = useState<Liff | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        const liffModule = (await import("@line/liff")).default;
        const liffId = process.env.NEXT_PUBLIC_LIFF_ID;

        if (!liffId) {
          throw new Error(
            "NEXT_PUBLIC_LIFF_ID is not set. Add it to your .env.local."
          );
        }

        await liffModule.init({ liffId });
        if (cancelled) return;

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

          const apiBase = process.env.NEXT_PUBLIC_API_URL ?? "";
          if (rawIdToken && apiBase) {
            try {
              const res = await fetch(`${apiBase}/api/auth/line-login`, {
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
              }
            } catch (e) {
              console.warn("Strapi LINE login token exchange error:", e);
            }
          }
        }

        setReady(true);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "LIFF init failed");
          setReady(true); // still "ready" so the UI can fall back gracefully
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
