"use client";

import { motion, useReducedMotion } from "motion/react";
import { useBookingStatus } from "@/lib/use-booking-status";

const gridUnion = "/home/grid-union.svg";
const glowTop = "/home/glow-top.svg";
const glowBottom = "/home/glow-bottom.svg";
const starDeco = "/home/star-deco.svg";
const lineH = "/home/line-h.svg";

const TIMELINE_DURATION = 8;

/** Figma CUSTOM_SPRING easing from motion context */
const springEase = (t: number) =>
  1 -
  Math.exp(-t * 7.6657) *
    (Math.cos(t * 6.7605) + 1.1339 * Math.sin(t * 6.7605));

type SparkleProps = {
  className?: string;
  opacityTimes: number[];
  scaleTimes: number[];
  animate: boolean;
};

function Sparkle({ className, opacityTimes, scaleTimes, animate }: SparkleProps) {
  const reduceMotion = useReducedMotion();

  if (!animate) {
    return null;
  }

  if (reduceMotion) {
    return (
      <div className={className}>
        <img src={starDeco} alt="" width={16} height={17} className="size-full" />
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scaleX: 1, scaleY: -1 }}
      animate={{
        opacity: [0, 0, 1, 1],
        scaleX: [1, 1, 1.01, 1, 1],
        scaleY: [-1, -1, -1.01, -1, -1],
      }}
      transition={{
        opacity: {
          duration: TIMELINE_DURATION,
          times: opacityTimes,
          ease: ["linear", springEase, "linear"],
        },
        scaleX: {
          duration: TIMELINE_DURATION,
          times: scaleTimes,
          ease: ["linear", "easeInOut", "easeInOut", "linear"],
        },
        scaleY: {
          duration: TIMELINE_DURATION,
          times: scaleTimes,
          ease: ["linear", "easeInOut", "easeInOut", "linear"],
        },
      }}
    >
      <img src={starDeco} alt="" width={16} height={17} className="size-full" />
    </motion.div>
  );
}

type AxisLineProps = {
  className?: string;
  width: number;
  axis: "x" | "y";
  from: number;
  times: number[];
  ease: Array<"linear" | "easeInOut" | "easeOut">;
  /** Static layout rotation wrapper (compose separately from motion transform) */
  rotateClassName?: string;
  animate: boolean;
};

function AxisLine({
  className,
  width,
  axis,
  from,
  times,
  ease,
  rotateClassName,
  animate,
}: AxisLineProps) {
  const reduceMotion = useReducedMotion();

  if (!animate) {
    return null;
  }

  const keyframes = times.length === 3 ? [from, 0, 0] : [from, from, 0, 0];

  const line = (
    <div className="relative h-0" style={{ width }}>
      <div className="absolute inset-[-0.75px_-4%]">
        <img src={lineH} alt="" className="block size-full max-w-none" />
      </div>
    </div>
  );

  const oriented = rotateClassName ? (
    <div className={`flex-none ${rotateClassName}`}>{line}</div>
  ) : (
    line
  );

  if (reduceMotion) {
    return <div className={className}>{oriented}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ [axis]: from }}
      animate={{ [axis]: keyframes }}
      transition={{
        [axis]: {
          duration: TIMELINE_DURATION,
          times,
          ease,
        },
      }}
    >
      {oriented}
    </motion.div>
  );
}

export function HomeAtmosphere() {
  const { cacheReady, booked } = useBookingStatus();
  // Wait for the cached status so an already-booked attendee never sees the
  // constellation animation start and then cut out.
  const animate = cacheReady && !booked;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Top green glow */}
      <div className="absolute left-[4.5rem] top-[-10rem] flex h-[474px] w-[430px] items-center justify-center">
        <div className="relative h-[329px] w-[396px] rotate-[73deg]">
          <img
            src={glowTop}
            alt=""
            className="absolute inset-[-97%_-80%] max-w-none size-full"
          />
        </div>
      </div>

      {/* Grid / constellation plane */}
      <div className="absolute left-[-2px] top-[94px] h-[699px] w-[493px] max-w-none">
        <img
          src={gridUnion}
          alt=""
          className="absolute inset-0 size-full max-w-none"
        />
      </div>

      {/* Animated constellation lines — positions from Figma (402px frame) */}
      <AxisLine
        className="absolute left-[240px] top-[211px] flex h-0 w-[42px] items-center justify-center"
        width={42}
        axis="x"
        from={-200}
        times={[0, 0.6028, 1]}
        ease={["easeInOut", "linear"]}
        rotateClassName="rotate-180"
        animate={animate}
      />
      <AxisLine
        className="absolute left-[309px] top-[211px] h-0 w-5"
        width={20}
        axis="x"
        from={200}
        times={[0, 0.532, 0.8829, 1]}
        ease={["linear", "easeOut", "linear"]}
        animate={animate}
      />
      <AxisLine
        className="absolute left-[346px] top-[235px] flex h-5 w-0 items-center justify-center"
        width={20}
        axis="y"
        from={-200}
        times={[0, 0.2293, 0.8679, 1]}
        ease={["linear", "easeInOut", "linear"]}
        rotateClassName="-rotate-90"
        animate={animate}
      />
      <AxisLine
        className="absolute left-[309px] top-[270px] flex h-0 w-6 items-center justify-center"
        width={24}
        axis="x"
        from={-200}
        times={[0, 0.0334, 0.7344, 1]}
        ease={["linear", "easeInOut", "linear"]}
        rotateClassName="rotate-180"
        animate={animate}
      />
      <AxisLine
        className="absolute left-[346px] top-[277px] flex h-[18px] w-0 items-center justify-center"
        width={18}
        axis="y"
        from={200}
        times={[0, 0.209, 0.5979, 1]}
        ease={["linear", "easeOut", "linear"]}
        rotateClassName="rotate-90"
        animate={animate}
      />
      <AxisLine
        className="absolute left-[288px] top-[176px] flex h-[21px] w-0 items-center justify-center"
        width={21}
        axis="y"
        from={-200}
        times={[0, 0.0644, 0.4539, 1]}
        ease={["linear", "easeInOut", "linear"]}
        rotateClassName="-rotate-90"
        animate={animate}
      />
      <AxisLine
        className="absolute left-[288px] top-[238px] flex h-8 w-0 items-center justify-center"
        width={32}
        axis="y"
        from={200}
        times={[0, 0.6124, 1]}
        ease={["easeOut", "linear"]}
        rotateClassName="-scale-y-100 rotate-90"
        animate={animate}
      />

      <Sparkle
        className="absolute left-[280px] top-[202px] size-4 overflow-hidden"
        opacityTimes={[0, 0.494, 0.6125, 1]}
        scaleTimes={[0, 0.494, 0.5532, 0.5979, 1]}
        animate={animate}
      />
      <Sparkle
        className="absolute left-[338px] top-[261px] size-4 overflow-hidden"
        opacityTimes={[0, 0.5979, 0.7164, 1]}
        scaleTimes={[0, 0.5979, 0.6571, 0.7018, 1]}
        animate={animate}
      />

      {/* Bottom red glow */}
      <div className="absolute right-0 top-[376px] flex h-[715px] w-[706px] items-center justify-center">
        <div className="relative h-[532px] w-[549px] -rotate-[67deg] -scale-y-100">
          <img
            src={glowBottom}
            alt=""
            className="absolute inset-[-34%_-33%] max-w-none size-full"
          />
        </div>
      </div>
    </div>
  );
}
