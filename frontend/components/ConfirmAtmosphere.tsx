/**
 * Figma frame width (node 5115:13387). Offsets are emitted in `cqw` so the
 * composition stays locked together as the layout column changes width.
 */
const FRAME = 402;
const u = (px: number) => `${((px / FRAME) * 100).toFixed(4)}cqw`;

export function ConfirmAtmosphere() {
  return (
    <div
      aria-hidden
      className="@container pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Bottom-left red glow — Figma 5115:13388. #D62828 has no theme token. */}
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

      {/* Top-right green glow — Figma 5115:13605 */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: u(128),
          top: u(-300),
          width: u(646.689),
          height: u(651.892),
        }}
      >
        <div
          className="rounded-full opacity-80"
          style={{
            width: u(499.201),
            height: u(489.263),
            transform: "rotate(66.73deg)",
            background:
              "linear-gradient(73.71deg, var(--color-green-500) 0%, var(--background) 69%)",
            filter: "blur(159px)",
          }}
        />
      </div>
    </div>
  );
}
