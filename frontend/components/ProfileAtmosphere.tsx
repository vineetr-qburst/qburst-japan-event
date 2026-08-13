const glowEllipse5 = "/profile/glow-ellipse-5.svg";
const glowEllipse8 = "/profile/glow-ellipse-8.svg";
const glowEllipse9 = "/profile/glow-ellipse-9.svg";

export function ProfileAtmosphere() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Mid-left glow — Figma node 5142:16823 */}
      <div className="absolute left-[-218px] top-[230px] flex h-[524px] w-[484px] items-center justify-center">
        <div className="flex-none -scale-y-100 rotate-[-67deg]">
          <div className="relative h-[346px] w-[421px]">
            <img
              src={glowEllipse5}
              alt=""
              className="absolute inset-[-92%_-75%] size-full max-w-none"
            />
          </div>
        </div>
      </div>

      {/* Top-right glow — Figma node 5142:16824 */}
      <div className="absolute left-[128px] top-[-193px] flex h-[652px] w-[647px] items-center justify-center">
        <div className="flex-none rotate-[67deg]">
          <div className="relative h-[489px] w-[499px]">
            <img
              src={glowEllipse8}
              alt=""
              className="absolute inset-[-37%_-36%] size-full max-w-none"
            />
          </div>
        </div>
      </div>

      {/* Bottom-right glow — Figma node 5220:20689 */}
      <div className="absolute left-[205px] top-[712px] flex h-[410px] w-[405px] items-center justify-center">
        <div className="flex-none -scale-y-100 rotate-[-67deg]">
          <div className="relative h-[305px] w-[315px]">
            <img
              src={glowEllipse9}
              alt=""
              className="absolute inset-[-59%_-57%] size-full max-w-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
