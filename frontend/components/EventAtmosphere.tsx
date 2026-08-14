const atmosphere = "/event/atmosphere.png";

/**
 * Figma frame width (node 5105:11890). Offsets are emitted in `cqw` so the
 * composition stays locked together as the layout column changes width.
 *
 * Figma includes a 94px mobile status+header we don't render — subtract it
 * from every top so the atmosphere aligns with the in-app content.
 */
const FRAME = 402;
const HEADER = 94;
const u = (px: number) => `${((px / FRAME) * 100).toFixed(4)}cqw`;
const top = (px: number) => u(px - HEADER);

export function EventAtmosphere() {
  return (
    <div
      aria-hidden
      className="@container pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Mid-left green glow — Figma 5115:13206 */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: u(-207),
          top: top(536),
          width: u(421.192),
          height: u(426.505),
        }}
      >
        <div
          className="rounded-full opacity-80"
          style={{
            width: u(327.702),
            height: u(317.555),
            transform: "scaleY(-1) rotate(-66.73deg)",
            background:
              "linear-gradient(73.71deg, var(--color-green-500) 0%, var(--background) 69%)",
            filter: "blur(159px)",
          }}
        />
      </div>

      {/* Top atmosphere image — Figma 5105:12095 */}
      <div
        className="absolute flex items-center justify-center mix-blend-screen"
        style={{
          left: u(-387),
          top: top(-296),
          width: u(1134.156),
          height: u(976.004),
        }}
      >
        <div
          className="relative overflow-hidden"
          style={{
            width: u(961),
            height: u(716),
            transform: "rotate(-17.84deg)",
          }}
        >
          <img
            src={atmosphere}
            alt=""
            className="absolute max-w-none"
            style={{
              height: "89.59%",
              left: "-0.04%",
              top: 0,
              width: "100.08%",
            }}
          />
        </div>
      </div>

      {/* Soft dark vignette over atmosphere — Figma 5105:12097 */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: u(-138),
          top: top(186),
          width: u(611),
          height: u(461),
        }}
      >
        <div
          className="rounded-full bg-background"
          style={{
            width: u(461),
            height: u(611),
            transform: "rotate(-90deg) scaleY(-1)",
            filter: "blur(54px)",
          }}
        />
      </div>

      {/* Bottom-right red glow — Figma 5115:12428. #D62828 has no theme token. */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: u(318.22),
          bottom: u(19),
          width: u(326.045),
          height: u(330.158),
        }}
      >
        <div
          className="rounded-full"
          style={{
            width: u(253.674),
            height: u(245.819),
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
