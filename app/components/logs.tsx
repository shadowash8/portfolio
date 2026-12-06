import Link from "next/link";
import { getAllLogs } from "@/app/lib/org";

interface LogsListProps {
  limit?: number;
}

export default async function LogsList({ limit }: LogsListProps) {
  const logs = await getAllLogs();
  const displayedLogs = limit ? logs.slice(0, limit) : logs;

  return (
    <div className="flex flex-col">
      {displayedLogs.map((log) => (
        <Link
          key={log.slug}
          href={`/logs/${log.slug}`}
          className="group -mx-3 flex items-baseline gap-4 rounded-lg px-3 py-2 transition-colors hover:bg-card"
        >
          <span className="w-[5.5rem] shrink-0 text-[12.5px] tabular-nums text-subtle">
            {log.date}
          </span>
          <span className="flex-1 text-[15px] leading-snug underline-offset-4 group-hover:underline">
            {log.title}
          </span>
          <span className="text-[13px] text-muted opacity-0 transition-opacity group-hover:opacity-100">
            →
          </span>
        </Link>
      ))}
    </div>
  );
}
