import Image from "next/image";
import Link from "next/link";

const backIcon = "/event/icon-back.svg";
const shareIcon = "/event/icon-share.svg";
const closeIcon = "/event/icon-close.svg";

type EventDetailHeaderProps = {
  title?: string;
};

export function EventDetailHeader({
  title = "QBurst x LY Corporation",
}: EventDetailHeaderProps) {
  return (
    <header className="relative z-20 grid w-full grid-cols-[66px_1fr_66px] items-center border-b border-neutral-200 bg-white px-5 py-1.5">
      <Link
        href="/"
        aria-label="Back to invitation"
        className="relative size-6 shrink-0 overflow-hidden justify-self-start"
      >
        <Image src={backIcon} alt="" width={24} height={24} className="size-full" />
      </Link>
      <h1 className="truncate text-center text-lg font-normal leading-8 text-background">
        {title}
      </h1>
      <div className="flex items-center justify-end gap-3.5">
        <button
          type="button"
          aria-label="Share"
          className="relative size-7 overflow-hidden"
        >
          <Image src={shareIcon} alt="" width={26} height={26} className="size-full" />
        </button>
        <Link
          href="/"
          aria-label="Close"
          className="relative size-7 overflow-hidden"
        >
          <Image src={closeIcon} alt="" width={26} height={26} className="size-full" />
        </Link>
      </div>
    </header>
  );
}
