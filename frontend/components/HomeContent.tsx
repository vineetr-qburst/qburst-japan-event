"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { HomeActions } from "@/components/HomeActions";

const backIcon = "/confirm/icon-back.svg";

type HomeContentProps = {
  /** Date/location info cards shown by default. */
  infoCards: ReactNode;
  /** The entry pass card, revealed in place of infoCards. */
  ticket: ReactNode;
};

export function HomeContent({ infoCards, ticket }: HomeContentProps) {
  const [showPass, setShowPass] = useState(true);

  if (showPass) {
    return (
      <div className="mt-12 flex flex-col items-center gap-6">
        <button
          type="button"
          onClick={() => setShowPass(false)}
          className="flex w-full items-center gap-1"
        >
          <span className="relative size-6 shrink-0 overflow-hidden">
            <Image src={backIcon} alt="" width={24} height={24} className="size-full" />
          </span>
          <span className="text-sm font-normal leading-relaxed text-foreground-secondary">
            Back
          </span>
        </button>

        {ticket}
      </div>
    );
  }

  return (
    <>
      <div className="mt-12 flex flex-col gap-4">{infoCards}</div>
      <HomeActions onViewPass={() => setShowPass(true)} />
    </>
  );
}
