"use client";

import Link from "next/link";
import { useLiff } from "@/lib/liff-provider";
import { useAttendeeProfile } from "@/lib/use-attendee-profile";
import { useBookingStatus } from "@/lib/use-booking-status";
import { HeaderTab } from "@/components/HeaderTab";

const dividerIcon = "/home/divider.svg";
const gridUnion = "/profile/grid-union.svg";
const qrIcon = "/profile/icon-qr.svg";
const confirmedIcon = "/profile/icon-confirmed.svg";

type ProfileContentProps = {
  eventTitle: string;
  dateLabel: string;
  timeLabel: string;
};

function getInitial(name: string) {
  const trimmed = name.trim();
  return trimmed ? trimmed.charAt(0).toUpperCase() : "?";
}

type ProfileRowProps = {
  label: string;
  value: string;
  loading?: boolean;
  isLast?: boolean;
};

function ProfileRow({
  label,
  value,
  loading = false,
  isLast = false,
}: ProfileRowProps) {
  return (
    <div
      className={`flex items-start justify-between gap-4 py-4${isLast ? "" : " border-b border-white/10"}`}
    >
      {/* Figma Grey/500 #737373 — no matching token (project grey-500 is translucent white) */}
      <dt className="text-xs font-normal leading-5 text-white/45">{label}</dt>
      <dd className="text-right text-sm font-medium leading-[22px] text-foreground-secondary">
        {loading && !value ? (
          <span
            aria-hidden
            className="block h-[22px] w-28 animate-pulse rounded-md bg-white/10"
          />
        ) : (
          value || "—"
        )}
      </dd>
    </div>
  );
}

export function ProfileContent({
  eventTitle,
  dateLabel,
  timeLabel,
}: ProfileContentProps) {
  const { profile } = useLiff();
  const { attendee, loading, error } = useAttendeeProfile();
  const { booked } = useBookingStatus();

  const displayName = attendee?.name || profile?.displayName || "Guest";
  console.log('attendee', attendee, profile);
  return (
    <>
      <HeaderTab />

      <div className="relative z-10 flex flex-1 flex-col gap-8 px-6 pb-36 pt-10">
        <div className="flex flex-col gap-6">
          {/* User header — Figma node 5142:16825 */}
          <div className="flex items-center gap-4 border-b border-white/10 pb-5">
            {/* The name sits alongside, so the avatar carries no extra meaning */}
            <div
              aria-hidden
              className="relative size-14.5 shrink-0 overflow-clip rounded-xl border border-dashed border-white/10 bg-white/13"
            >
              {profile?.pictureUrl ? (
                <img
                  src={profile.pictureUrl}
                  alt=""
                  className="size-full object-cover"
                />
              ) : (
                <span className="flex size-full items-center justify-center text-2xl font-bold text-white/30">
                  {getInitial(displayName)}
                </span>
              )}
            </div>

            <div className="flex min-w-0 flex-col">
              <p className="text-xl font-semibold leading-9 text-foreground">
                {displayName}
              </p>
              <div className="flex items-center gap-1">
                <span className="inline-flex h-3.5 w-5 shrink-0 items-center justify-center rounded-sm bg-green-500">
                  {/* 7px sits below the type scale; #011508 has no token */}
                  <span className="text-[7px] font-semibold leading-none text-[#011508]">
                    LINE
                  </span>
                </span>
                <span className="text-xs leading-[22px] text-foreground-secondary">
                  Linked With LINE
                </span>
              </div>
            </div>
          </div>

          {/* Your Visit — Figma node 5142:16853 (design copy reads "Your Vist") */}
          
            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold leading-9 text-foreground">
                Your Visit
              </h2>

              <div className="relative overflow-clip rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur-2xl">
                <img
                  src={gridUnion}
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute right-0 top-[-46px] h-[137px] w-[158px] max-w-none"
                />

                <div className="relative flex flex-col gap-4 p-6">
                  <div className="flex flex-col gap-4 border-b border-white/10 pb-4">
                    <h3 className="text-xl font-semibold leading-normal text-foreground">
                      {eventTitle}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs leading-[22px] text-foreground-secondary">
                        {dateLabel}
                      </span>
                      <img
                        src={dividerIcon}
                        alt=""
                        aria-hidden
                        className="h-4 w-px"
                      />
                      <span className="text-xs leading-[22px] text-foreground-secondary">
                        {timeLabel}
                      </span>
                    </div>
                  </div>
                  {
                    booked ? (<div className="flex items-center justify-between gap-4">
                      <Link
                        href="/pass"
                        className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white px-3 py-1.5 text-sm leading-5 text-background"
                      >
                        <span className="relative size-4 shrink-0 overflow-clip">
                          <img
                            src={qrIcon}
                            alt=""
                            className="absolute inset-0 size-full max-w-none"
                          />
                        </span>
                        View Your Pass
                      </Link>
  
                      <div className="flex items-center gap-2">
                        <span className="relative size-4 shrink-0 overflow-clip">
                          <img
                            src={confirmedIcon}
                            alt=""
                            className="absolute inset-0 size-full max-w-none"
                          />
                        </span>
                        <span className="text-xs leading-5 text-foreground">
                          Confirmed
                        </span>
                      </div>
                    </div>)
                    : (
                    <div className="flex items-center justify-between gap-4">
                    <Link
                      href="/event"
                      className="inline-flex shrink-0 w-[50%] items-center gap-2.5 rounded-full bg-white px-3 py-1.5 text-sm leading-5 text-background"
                      >
                       
                        Open Invitation
                      </Link>
                    </div>
                    )
                  }
                  
                </div>
              </div>
            </section>
        
        </div>

        {/* Profile details — Figma node 5142:16835 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold leading-9 text-foreground">
            Profile
          </h2>

          <dl className="flex flex-col" aria-busy={loading}>
            <ProfileRow label="Name" value={displayName} loading={loading} />
            <ProfileRow
              label="Title"
              value={attendee?.profession ?? ""}
              loading={loading}
            />
            <ProfileRow
              label="Company"
              value={attendee?.company ?? ""}
              loading={loading}
            />
            <ProfileRow
              label="Phone"
              value={attendee?.phone ?? ""}
              loading={loading}
            />
            <ProfileRow
              label="Email"
              value={attendee?.email ?? ""}
              loading={loading}
              isLast
            />
          </dl>

          {error && (
            <p role="status" className="text-xs leading-5 text-white/45">
              Couldn&apos;t refresh your profile. Showing the details we have.
            </p>
          )}
        </section>
      </div>
    </>
  );
}
