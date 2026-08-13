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
      <div className="absolute left-[calc(50%-193px)] top-[536px] flex h-[427px] w-[421px] -translate-x-1/2 items-center justify-center">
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
      <div className="absolute left-1/2 top-[-397px] flex h-[985px] w-[1177px] -translate-x-1/2 items-center justify-center mix-blend-screen">
        <div className="relative h-[716px] w-[961px] rotate-[-18deg]">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src={atmosphere}
              alt=""
              className="absolute h-[89.59%] left-[-0.04%] max-w-none top-0 w-[100.08%]"
            />
          </div>
        </div>
      </div>
      {/* <div className={`w-[961px] h-[716px] rotate-[-17.842deg] aspect-[51/38] bg-gray-300 bg-[url(${atmosphere})] bg-no-repeat bg-[position:-0.431px_0px] bg-[size:100.076%_89.592%] mix-blend-screen`}>

      </div> */}

      {/* Upper soft glow */}
      <div className="absolute left-[calc(50%-91px)] top-[-129px] flex h-[461px] w-[611px] -translate-x-1/2 items-center justify-center">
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
      <div className="absolute left-[calc(50%+285px)] top-[1008px] flex h-[330px] w-[326px] -translate-x-1/2 items-center justify-center">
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
