import type { Metadata } from "next";
import Link from "next/link";
import MonthCalendar from "@/components/month-calendar";
import { events } from "@/lib/data";

export const metadata: Metadata = {
  title: "Calendar — PHECA",
};

export default function CalendarPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-sm font-semibold uppercase tracking-wide text-brand-orange-600">
          Event Calendar
        </h1>
        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-teal-950 sm:text-4xl">
          Plan around PHECA
        </p>
        <p className="mt-4 text-base leading-7 text-brand-teal-900/70">
          The same events as our{" "}
          <Link href="/events" className="font-semibold text-brand-teal-700">
            events list
          </Link>
          , in calendar form. Click any event to see details.
        </p>
      </div>

      <div className="mt-10">
        <MonthCalendar events={events} />
      </div>
    </div>
  );
}
