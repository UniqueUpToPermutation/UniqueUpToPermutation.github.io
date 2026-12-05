import { format, parseISO } from "date-fns";

export function DateFormatter({ dateString }: { dateString: string }) {
  return (
    <time className="text-[larger] font-bold" dateTime={dateString}>
      {format(parseISO(dateString), "LLLL d, yyyy")}
    </time>
  );
}
