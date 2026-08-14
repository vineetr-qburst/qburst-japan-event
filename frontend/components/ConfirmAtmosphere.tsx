/**
 * Figma frame width (node 5115:13679). Offsets are emitted in `cqw` so the
 * composition stays locked together as the layout column changes width.
 *
 * Figma includes a 94px mobile status+header we don't render — subtract it
 * from every top so the atmosphere aligns with the in-app content.
 */
const FRAME = 402;
const HEADER = 94;
const u = (px: number) => `${((px / FRAME) * 100).toFixed(4)}cqw`;
const top = (px: number) => u(px - HEADER);

export function ConfirmAtmosphere() {
  return (
    <div
      aria-hidden
      className="@container pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Bottom-left red glow — Figma 5115:13835. #D62828 has no theme token. */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: u(-102),
          top: top(484),
          width: u(455.839),
          height: u(436.89),
        }}
      >
        <div
          className="rounded-full"
          style={{
            width: u(321.67),
            height: u(357.864),
            transform: "scaleY(-1) rotate(-66.73deg)",
            background:
              "linear-gradient(75.09deg, #D62828 14%, transparent 90%)",
            opacity: 0.25,
            filter: "blur(90px)",
          }}
        />
      </div>

      {/* Top-right green glow — Figma 5115:13836 */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: u(128),
          top: top(-193),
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
