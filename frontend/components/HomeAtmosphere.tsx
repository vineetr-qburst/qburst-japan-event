"use client";

import { motion, useReducedMotion } from "motion/react";
import { useBookingStatus } from "@/lib/use-booking-status";

const gridUnion = "/home/grid-union.svg";

/**
 * Figma frame width (node 5101:11605). Offsets are emitted in `cqw` so the
 * composition stays locked together as the layout column changes width.
 */
const FRAME = 402;
const u = (px: number) => `${((px / FRAME) * 100).toFixed(4)}cqw`;

const TIMELINE_DURATION = 8;

/** Figma CUSTOM_SPRING easing from the constellation motion context. */
const springEase = (t: number) =>
  1 -
  Math.exp(-t * 7.6657) *
    (Math.cos(t * 6.7605) + 1.1339 * Math.sin(t * 6.7605));

const STAR_CLIP =
  "polygon(50% 0%, 61.6% 34.4%, 100% 50%, 61.6% 65.6%, 50% 100%, 38.4% 65.6%, 0% 50%, 38.4% 34.4%)";

type SparkleProps = {
  left: number;
  top: number;
  opacityTimes: number[];
  scaleTimes: number[];
  animate: boolean;
};

function Sparkle({
  left,
  top,
  opacityTimes,
  scaleTimes,
  animate,
}: SparkleProps) {
  const reduceMotion = useReducedMotion();

  if (!animate) {
    return null;
  }

  const box = {
    left: u(left),
    top: u(top),
    width: u(16),
    height: u(17),
    clipPath: STAR_CLIP,
  };

  if (reduceMotion) {
    return (
      <div className="absolute overflow-hidden bg-green-500" style={box} />
    );
  }

  return (
    <motion.div
      className="absolute overflow-hidden bg-green-500"
      style={box}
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
    />
  );
}

type AxisLineProps = {
  left: number;
  top: number;
  length: number;
  axis: "x" | "y";
  from: number;
  times: number[];
  ease: Array<"linear" | "easeInOut" | "easeOut">;
  rotateClassName?: string;
  animate: boolean;
};

function AxisLine({
  left,
  top,
  length,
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
  const horizontal = axis === "x";

  const line = (
    <div className="relative h-0" style={{ width: u(length) }}>
      <div
        className="absolute opacity-50"
        style={{
          inset: `${u(-0.75)} -4%`,
          background:
            "linear-gradient(90deg, var(--color-green-500) 50%, transparent 100%)",
          borderRadius: 9999,
        }}
      />
    </div>
  );

  const oriented = rotateClassName ? (
    <div className={`flex-none ${rotateClassName}`}>{line}</div>
  ) : (
    line
  );

  const placement = {
    left: u(left),
    top: u(top),
    width: horizontal ? u(length) : 0,
    height: horizontal ? 0 : u(length),
  };

  if (reduceMotion) {
    return (
      <div
        className="absolute flex items-center justify-center"
        style={placement}
      >
        {oriented}
      </div>
    );
  }

  return (
    <motion.div
      className="absolute flex items-center justify-center"
      style={placement}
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
  const animate = cacheReady && !booked;

  return (
    <div
      aria-hidden
      className="@container pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Top green glow — Figma 5101:11606 */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: u(153.77),
          top: u(-87.12),
          width: u(349.11),
          height: u(385.143),
        }}
      >
        <div
          className="rounded-full opacity-80"
          style={{
            width: u(321.121),
            height: u(266.822),
            transform: "rotate(72.99deg)",
            background:
              "linear-gradient(73.71deg, var(--color-green-500) 0%, var(--background) 69%)",
            filter: "blur(159px)",
          }}
        />
      </div>

      {/* Grid + baked-in stars — Figma Union 5101:11608 */}
      <div
        className="absolute"
        style={{
          left: u(-2.17),
          top: u(94),
          width: u(493.167),
          height: u(699),
        }}
      >
        <img
          src={gridUnion}
          alt=""
          className="absolute inset-0 size-full max-w-none"
        />
      </div>

      {/* Constellation — Figma motion timeline, 402px-frame positions */}
      <AxisLine
        left={240}
        top={211}
        length={42}
        axis="x"
        from={-200}
        times={[0, 0.6028, 1]}
        ease={["easeInOut", "linear"]}
        rotateClassName="rotate-180"
        animate={animate}
      />
      <AxisLine
        left={309}
        top={211}
        length={20}
        axis="x"
        from={200}
        times={[0, 0.532, 0.8829, 1]}
        ease={["linear", "easeOut", "linear"]}
        animate={animate}
      />
      <AxisLine
        left={346}
        top={235}
        length={20}
        axis="y"
        from={-200}
        times={[0, 0.2293, 0.8679, 1]}
        ease={["linear", "easeInOut", "linear"]}
        rotateClassName="-rotate-90"
        animate={animate}
      />
      <AxisLine
        left={309}
        top={270}
        length={24}
        axis="x"
        from={-200}
        times={[0, 0.0334, 0.7344, 1]}
        ease={["linear", "easeInOut", "linear"]}
        rotateClassName="rotate-180"
        animate={animate}
      />
      <AxisLine
        left={346}
        top={277}
        length={18}
        axis="y"
        from={200}
        times={[0, 0.209, 0.5979, 1]}
        ease={["linear", "easeOut", "linear"]}
        rotateClassName="rotate-90"
        animate={animate}
      />
      <AxisLine
        left={288}
        top={176}
        length={21}
        axis="y"
        from={-200}
        times={[0, 0.0644, 0.4539, 1]}
        ease={["linear", "easeInOut", "linear"]}
        rotateClassName="-rotate-90"
        animate={animate}
      />
      <AxisLine
        left={288}
        top={238}
        length={32}
        axis="y"
        from={200}
        times={[0, 0.6124, 1]}
        ease={["easeOut", "linear"]}
        rotateClassName="-scale-y-100 rotate-90"
        animate={animate}
      />

      <Sparkle
        left={280}
        top={202}
        opacityTimes={[0, 0.494, 0.6125, 1]}
        scaleTimes={[0, 0.494, 0.5532, 0.5979, 1]}
        animate={animate}
      />
      <Sparkle
        left={338}
        top={261}
        opacityTimes={[0, 0.5979, 0.7164, 1]}
        scaleTimes={[0, 0.5979, 0.6571, 0.7018, 1]}
        animate={animate}
      />

      {/* Bottom red glow — pinned to the bottom-left corner. #D62828 has no theme token. */}
      <div
        className="absolute bottom-0 left-0 flex -translate-x-1/2 translate-y-1/2 items-center justify-center"
        style={{
          width: u(705.625),
          height: u(714.525),
        }}
      >
        <div
          className="rounded-full"
          style={{
            width: u(549),
            height: u(532),
            transform: "scaleY(-1) rotate(-66.73deg)",
            background:
              "linear-gradient(75.09deg, #D62828 14%, transparent 90%)",
            opacity: 0.25,
            filter: "blur(90px)",
          }}
        />
      </div>
    </div>
  );
}
