type HeaderTabProps = {
  className?: string;
};

/**
 * Decorative brand accent bar that sits above the header on every screen.
 * The caps are fixed at 56px as in the design; the navy bar absorbs any
 * width beyond the 402px design frame.
 */
export function HeaderTab({ className = "" }: HeaderTabProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex h-1.75 w-full items-center ${className}`}
    >
      <div className="h-full w-14 shrink-0 bg-green-500" />
      <div className="h-full flex-1 bg-blue-1000" />
      <div className="h-full w-14 shrink-0 bg-red-500" />
    </div>
  );
}
