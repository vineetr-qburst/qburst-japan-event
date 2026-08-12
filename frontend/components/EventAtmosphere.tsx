const atmosphere = "/event/atmosphere.png";
const glowEllipse8 = "/event/glow-ellipse-8.svg";
const glowEllipse7 = "/event/glow-ellipse-7.svg";
const glowEllipse5 = "/event/glow-ellipse-5.svg";

export function EventAtmosphere() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Mid-left red glow */}
      <div className="absolute left-[-207px] top-[536px] flex h-[427px] w-[421px] items-center justify-center">
        <div className="flex-none -scale-y-100 rotate-[-67deg]">
          <div className="relative h-[318px] w-[328px]">
            <img
              src={glowEllipse8}
              alt=""
              className="absolute inset-[-100%_-97%] size-full max-w-none"
            />
          </div>
        </div>
      </div>

      {/* Top atmosphere image */}
      <div className="absolute left-[-387px] top-[-296px] flex h-[976px] w-[1134px] items-center justify-center mix-blend-screen">
        <div className="relative h-[716px] w-[961px] rotate-[-18deg]">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src={atmosphere}
              alt=""
              className="absolute left-0 top-0 h-[90%] w-full max-w-none"
            />
          </div>
        </div>
      </div>

      {/* Upper soft glow */}
      <div className="absolute left-[-138px] top-[186px] flex h-[461px] w-[611px] items-center justify-center">
        <div className="flex-none -rotate-90 -scale-y-100">
          <div className="relative h-[611px] w-[461px]">
            <img
              src={glowEllipse7}
              alt=""
              className="absolute inset-[-18%_-23%] size-full max-w-none"
            />
          </div>
        </div>
      </div>

      {/* Bottom-right glow */}
      <div className="absolute left-[318px] top-[1008px] flex h-[330px] w-[326px] items-center justify-center">
        <div className="flex-none -scale-y-100 rotate-[-67deg]">
          <div className="relative h-[246px] w-[254px]">
            <img
              src={glowEllipse5}
              alt=""
              className="absolute inset-[-73%_-71%] size-full max-w-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
