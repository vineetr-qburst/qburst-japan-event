type HeaderTabProps = {
  segments?: number[];
  colors?: string[];
  height?: number;
  className?: string;
};

export function HeaderTab({
  segments = [56, 290, 56],
  colors = ["bg-green-500", "bg-blue-1000", "bg-red-500"],
  height = 7,
  className = "",
}: HeaderTabProps) {
  return (
    <div
      className={`flex items-center w-full ${className}`}
      style={{ height: `${height}px` }}
    >
      {segments.map((value, i) => (
        <div
          key={i}
          className={`${colors[i] ?? "bg-gray-300"} h-full`}
          style={{ flexGrow: value, flexBasis: 0 }}
        />
      ))}
    </div>
  );
}
