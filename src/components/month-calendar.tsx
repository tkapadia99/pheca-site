"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { formatEventTime, type PhecaEvent } from "@/lib/data";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export default function MonthCalendar({ events }: { events: PhecaEvent[] }) {
  const initialMonth = useMemo(() => {
    const upcoming = events
      .map((e) => new Date(e.startAt))
      .sort((a, b) => +a - +b)
      .find((d) => d >= new Date());
    const base = upcoming ?? new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  }, [events]);

  const [cursor, setCursor] = useState(initialMonth);

  const days = useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const firstOfMonth = new Date(year, month, 1);
    const startOffset = firstOfMonth.getDay();
    const gridStart = new Date(year, month, 1 - startOffset);

    return Array.from({ length: 42 }, (_, i) => {
      const date = new Date(gridStart);
      date.setDate(gridStart.getDate() + i);
      return date;
    });
  }, [cursor]);

  const eventsByDay = (date: Date) =>
    events.filter((e) => sameDay(new Date(e.startAt), date));

  const monthLabel = cursor.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-brand-teal-950">
          {monthLabel}
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setCursor((c) => new Date(c.getFullYear(), c.getMonth() - 1, 1))
            }
            className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-teal-100 text-brand-teal-700 hover:bg-brand-teal-50"
            aria-label="Previous month"
          >
            &larr;
          </button>
          <button
            type="button"
            onClick={() => setCursor(new Date(new Date().getFullYear(), new Date().getMonth(), 1))}
            className="rounded-full border border-brand-teal-100 px-3.5 py-1.5 text-sm font-medium text-brand-teal-700 hover:bg-brand-teal-50"
          >
            Today
          </button>
          <button
            type="button"
            onClick={() =>
              setCursor((c) => new Date(c.getFullYear(), c.getMonth() + 1, 1))
            }
            className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-teal-100 text-brand-teal-700 hover:bg-brand-teal-50"
            aria-label="Next month"
          >
            &rarr;
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-7 gap-px overflow-hidden rounded-2xl border border-brand-teal-100 bg-brand-teal-100">
        {WEEKDAYS.map((d) => (
          <div
            key={d}
            className="bg-brand-teal-50 py-2 text-center text-xs font-semibold uppercase tracking-wide text-brand-teal-700"
          >
            {d}
          </div>
        ))}

        {days.map((date) => {
          const inMonth = date.getMonth() === cursor.getMonth();
          const dayEvents = eventsByDay(date);
          const isToday = sameDay(date, new Date());

          return (
            <div
              key={date.toISOString()}
              className={`min-h-24 sm:min-h-28 bg-white p-2 ${
                inMonth ? "" : "bg-brand-cream/60"
              }`}
            >
              <span
                className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                  isToday
                    ? "bg-brand-orange-500 text-white"
                    : inMonth
                    ? "text-brand-teal-950"
                    : "text-brand-teal-900/30"
                }`}
              >
                {date.getDate()}
              </span>

              <div className="mt-1 flex flex-col gap-1">
                {dayEvents.slice(0, 2).map((e) => (
                  <Link
                    key={e.slug}
                    href={`/events/${e.slug}`}
                    className="block truncate rounded-md bg-brand-teal-50 px-1.5 py-0.5 text-[11px] font-medium text-brand-teal-800 hover:bg-brand-teal-100"
                    title={e.title}
                  >
                    {formatEventTime(e.startAt)} {e.title}
                  </Link>
                ))}
                {dayEvents.length > 2 && (
                  <span className="px-1.5 text-[11px] font-medium text-brand-teal-900/50">
                    +{dayEvents.length - 2} more
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
