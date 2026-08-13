const glowEllipse9 = "/confirm/glow-ellipse-9.svg";
const glowEllipse8 = "/confirm/glow-ellipse-8.svg";

export function ConfirmAtmosphere() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Bottom-left red glow */}
      <div className="absolute right-0 top-[376px] flex h-[715px] w-[706px] items-center justify-center">
        <div className="relative h-[532px] w-[549px] -rotate-[67deg] -scale-y-100">
          <img
            src={glowEllipse9}
            alt=""
            className="absolute inset-[-34%_-33%] max-w-none size-full"
          />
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
