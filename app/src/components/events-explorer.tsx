"use client";

import { useMemo, useState } from "react";
import EventCard from "@/components/event-card";
import type { PhecaEvent } from "@/lib/data";

const FILTERS = ["All", "Upcoming", "Past"] as const;

export default function EventsExplorer({
  events,
}: {
  events: PhecaEvent[];
}) {
  const [when, setWhen] = useState<(typeof FILTERS)[number]>("Upcoming");
  const [type, setType] = useState<string>("All types");

  const eventTypes = useMemo(
    () => ["All types", ...Array.from(new Set(events.map((e) => e.eventType)))],
    [events]
  );

  const filtered = useMemo(() => {
    const now = new Date();
    return events
      .filter((e) => {
        if (when === "Upcoming") return new Date(e.startAt) >= now;
        if (when === "Past") return new Date(e.startAt) < now;
        return true;
      })
      .filter((e) => type === "All types" || e.eventType === type)
      .sort((a, b) => +new Date(a.startAt) - +new Date(b.startAt));
  }, [events, when, type]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex rounded-full border border-brand-teal-100 bg-white p-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setWhen(f)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                when === f
                  ? "bg-brand-teal-700 text-white"
                  : "text-brand-teal-900/70 hover:bg-brand-teal-50"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="rounded-full border border-brand-teal-100 bg-white px-4 py-2 text-sm font-medium text-brand-teal-900 focus:outline-none focus:ring-2 focus:ring-brand-teal-300"
        >
          {eventTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-16 rounded-2xl border border-dashed border-brand-teal-200 py-16 text-center text-brand-teal-900/60">
          No events match those filters.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
