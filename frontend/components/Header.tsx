import Image from "next/image";
import Link from "next/link";

const qburstLogo = "/qb-logo.svg";
const highAiWordmark = "/high-ai.svg";
const lineLogo = "/line-logo.svg";
const userIcon = "/user-icon.svg";

const avatarClasses =
  "flex size-10 shrink-0 items-center justify-center rounded-full border border-grey-500 bg-white/5";

type HeaderProps = {
  /** When set, the avatar renders as a link to this route instead of plain decoration. */
  className?: string;
};

export function Header({ className = "" }: HeaderProps) {
  const avatarIcon = <Image src={userIcon} alt="" width={20} height={20} />;

  return (
    // Figma blurs the backdrop by 13px; backdrop-blur-md (12px) is the nearest token.
    <header
      className={`flex w-full items-center justify-between p-6 backdrop-blur-md ${className}`}
    >
      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-2">
          <Image src={qburstLogo} alt="QBurst" width={74} height={32} priority />
          <Image
            src={highAiWordmark}
            alt="A High AI-Q Company"
            width={59}
            height={24}
            priority
          />
        </div>
        <Image src={lineLogo} alt="LINE Yahoo" width={98} height={23} priority />
      </div>

     
        <Link
          href="/profile"
          aria-label="View your profile"
          className={`${avatarClasses} transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
        >
          {avatarIcon}
        </Link>
      
    </header>
  );
}
