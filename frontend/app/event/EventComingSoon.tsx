const megaphoneIcon = "/event/icon-megaphone.svg";

// Shown instead of <EventContent /> when the agenda/speaker data hasn't
// been finalized yet (i.e. both arrays are empty).
export function EventComingSoon() {
  return (
    <div className="flex w-full flex-col items-center gap-8 rounded-[25px] bg-white/[0.07] px-3 py-[42px] backdrop-blur-[2px]">
      <div className="relative flex size-[60px] shrink-0 items-center justify-center overflow-hidden rounded-xl border-[1.25px] border-white/10 bg-white/[0.04]">
        <span className="relative block size-9 shrink-0 -rotate-[22deg]">
          <img
            src={megaphoneIcon}
            alt=""
            className="absolute inset-0 size-full max-w-none"
          />
        </span>
      </div>

      <div className="flex flex-col items-center gap-3.5 text-center">
        <p className="max-w-[260px] text-lg font-semibold leading-relaxed text-foreground">
          Agenda &amp; Speakers to be announced.
        </p>
        <p className="max-w-[296px] text-xs font-light leading-5 text-foreground-secondary">
          We are currently finalizing our line-up of industry experts and
          session topics. Stay tuned for the full agenda.
        </p>
      </div>
    </div>
  );
}
