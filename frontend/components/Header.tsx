import Image from "next/image";

const qburstLogo = "/qb-logo.svg";
const lineLogo = "/line-logo.svg";
const highAI = "/high-ai.svg";
const userIcon = "/user.svg";

export function Header() {
  return (
    <div className="flex flex-row justify-between w-[100%] align-center items-center p-[24px]">
      <div className="flex gap-2 ">
        <Image src={qburstLogo} alt="QBurst" width={74} height={31} />
        <Image src={highAI} alt="High AI-Q" width={74} height={22} />
        <Image src={lineLogo} alt="LINE" width={98} height={22} />
      </div>
      <div>
        <Image src={userIcon} alt="User" width={40} height={40} />
      </div>
    </div>
  );
}
