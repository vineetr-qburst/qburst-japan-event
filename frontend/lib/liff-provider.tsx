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

interface LiffContextValue {
  ready: boolean;
  loggedIn: boolean;
  profile: LiffProfile | null;
  idToken: string | null;
  error: string | null;
  login: () => void;
}

const LiffContext = createContext<LiffContextValue>({
  ready: false,
  loggedIn: false,
  profile: null,
  idToken: null,
  error: null,
  login: () => {},
});

export function LiffProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [profile, setProfile] = useState<LiffProfile | null>(null);
  const [idToken, setIdToken] = useState<string | null>(null);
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
          setIdToken(liffModule.getIDToken());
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
      value={{ ready, loggedIn, profile, idToken, error, login }}
    >
      {children}
    </LiffContext.Provider>
  );
}

export function useLiff() {
  return useContext(LiffContext);
}
