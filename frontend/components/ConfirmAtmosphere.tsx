const glowEllipse9 = "/confirm/glow-ellipse-9.svg";
const glowEllipse8 = "/confirm/glow-ellipse-8.svg";

export function ConfirmAtmosphere() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Bottom-left red glow */}
      <div className="absolute left-[-102px] top-[484px] flex h-[437px] w-[456px] items-center justify-center">
        <div className="flex-none -scale-y-100 rotate-[-67deg]">
          <div className="relative h-[358px] w-[322px]">
            <img
              src={glowEllipse9}
              alt=""
              className="absolute inset-[-50%_-56%] size-full max-w-none"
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
