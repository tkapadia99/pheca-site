import type { Metadata } from "next";
import EventsExplorer from "@/components/events-explorer";
import { events } from "@/lib/data";

export const metadata: Metadata = {
  title: "Events — PHECA",
};

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-sm font-semibold uppercase tracking-wide text-brand-orange-600">
          Our Events
        </h1>
        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-teal-950 sm:text-4xl">
          Something for every family, all year long
        </p>
        <p className="mt-4 text-base leading-7 text-brand-teal-900/70">
          Browse upcoming socials, playgroups, and festivals. Some events are
          open to the public — members-only events are marked and require
          logging in to register.
        </p>
      </div>

      <div className="mt-10">
        <EventsExplorer events={events} />
      </div>
    </div>
  );
}
