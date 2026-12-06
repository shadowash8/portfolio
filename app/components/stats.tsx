"use client";

import { useEffect, useState, useRef } from "react";
import { ActivityCalendar, type Activity } from "react-activity-calendar";

type StatsProps = {
  year?: "last" | "all" | number;
};

type ContributionResponse = {
  contributions: Activity[];
};

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const formatActivityDate = (date: string) => {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return `${parsed.getDate()} ${monthNames[parsed.getMonth()]} ${parsed.getFullYear()}`;
};

const Stats = ({ year: initialYear = 2026 }: StatsProps) => {
  const [data, setData] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [year, setYear] = useState<StatsProps["year"]>(initialYear);
  const scrollRef = useRef<HTMLDivElement>(null);
  const currentYear = new Date().getFullYear();
  const yearOptions: number[] = Array.from(
    { length: Math.max(currentYear - 2021 + 1, 1) },
    (_, index) => currentYear - index,
  );

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        e.stopPropagation();
        el.scrollLeft += e.deltaY;
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [data]);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    const fetchContributions = async () => {
      try {
        if (!active) return;

        setLoading(true);
        setError(null);

        const apiYear = year === currentYear ? "last" : year;
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/shadowash8?y=${apiYear}`,
          { signal: controller.signal },
        );

        if (!res.ok) {
          throw new Error("Failed to fetch contribution data");
        }

        const json = (await res.json()) as ContributionResponse;
        if (active) {
          setData(json.contributions);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }

        if (active) {
          setError(
            err instanceof Error ? err.message : "Something went wrong",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchContributions();

    return () => {
      active = false;
      controller.abort();
    };
  }, [year, currentYear]);

  if (loading) {
    return (
      <div className="space-y-3 py-2">
        <div className="h-24 w-full animate-pulse rounded-lg bg-card" />
        <div className="h-2.5 w-40 animate-pulse rounded bg-card" />
      </div>
    );
  }

  if (error) {
    return <p className="py-4 text-sm text-muted">{error}</p>;
  }

  return (
    <section id="stats" className="w-full">
      <div
        ref={scrollRef}
        data-lenis-prevent="true"
        className="w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        <div className="min-w-max">
          <ActivityCalendar
            data={data}
            theme={{
              light: ["#ebedf0", "#d6d6d1", "#a9a9a3", "#6f6f69", "#191917"],
              dark: ["#1b1b1a", "#2c2c2a", "#454542", "#6a6a65", "#e6e6e3"],
            }}
            blockSize={9}
            blockMargin={1.5}
            blockRadius={2}
            fontSize={12}
            showWeekdayLabels
            showColorLegend={false}
            showTotalCount={false}
            tooltips={{
              activity: {
                placement: "top",
                withArrow: true,
                offset: { mainAxis: 10 },
                text: (activity) =>
                  `${formatActivityDate(activity.date)} • ${activity.count} contribution${activity.count === 1 ? "" : "s"}`,
              },
            }}
          />
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-1.5 text-[12px] text-subtle sm:flex-row sm:items-center sm:justify-between">
        <span>
          {data.reduce((sum, activity) => sum + activity.count, 0)}{" "}
          contributions{" "}
          {year === currentYear ? "in the last year" : `in ${year}`}
        </span>

        <div className="flex items-center gap-3">
          {yearOptions.map((option) => {
            const isActive = year === option;

            return (
              <button
                key={option}
                type="button"
                onClick={() => setYear(option)}
                className={`transition-colors ${
                  isActive
                    ? "text-foreground"
                    : "text-subtle hover:text-foreground"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
