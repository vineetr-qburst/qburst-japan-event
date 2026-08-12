const glowEllipse5 = "/pass/glow-ellipse-5.svg";
const glowEllipse8 = "/pass/glow-ellipse-8.svg";

export function PassAtmosphere() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Bottom-left red glow */}
      <div className="absolute left-[-173px] top-[330px] flex h-[740px] w-[685px] items-center justify-center">
        <div className="flex-none -scale-y-100 rotate-[-67deg]">
          <div className="relative h-[489px] w-[596px]">
            <img
              src={glowEllipse5}
              alt=""
              className="absolute inset-[-37%_-30%] size-full max-w-none"
            />
          </div>
        </div>
      </div>

      {/* Top-right green glow */}
      <div className="absolute left-[128px] top-[-193px] flex h-[652px] w-[647px] items-center justify-center">
        <div className="flex-none rotate-[67deg]">
          <div className="relative h-[489px] w-[499px]">
            <img
              src={glowEllipse8}
              alt=""
              className="absolute inset-[-65%_-64%] size-full max-w-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
