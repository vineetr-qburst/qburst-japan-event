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
  const [showPass, setShowPass] = useState(false);

  if (showPass) {
    return (
      <div className="mt-12 flex flex-col items-center gap-6">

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
