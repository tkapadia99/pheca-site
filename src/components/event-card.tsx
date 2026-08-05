import Link from "next/link";
import {
  type PhecaEvent,
  formatEventDate,
  formatEventTime,
} from "@/lib/data";

export default function EventCard({ event }: { event: PhecaEvent }) {
  const date = new Date(event.startAt);
  const month = date.toLocaleDateString("en-US", { month: "short" });
  const day = date.toLocaleDateString("en-US", { day: "numeric" });

  return (
    <Link
      href={`/events/${event.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-brand-teal-100 bg-white transition-all hover:-translate-y-0.5 hover:border-brand-teal-200 hover:shadow-lg hover:shadow-brand-teal-900/5"
    >
      <div className="flex items-start justify-between p-5 pb-0">
        <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-teal-50 text-brand-teal-700">
          <span className="text-[10px] font-semibold uppercase leading-none">
            {month}
          </span>
          <span className="text-lg font-bold leading-tight">{day}</span>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          {event.visibility === "members_only" && (
            <span className="rounded-full bg-brand-orange-50 px-2.5 py-1 text-[11px] font-semibold text-brand-orange-700">
              Members only
            </span>
          )}
          <span className="rounded-full bg-brand-teal-50 px-2.5 py-1 text-[11px] font-semibold text-brand-teal-700">
            {event.eventType}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5 pt-4">
        <h3 className="text-lg font-semibold text-brand-teal-950 transition-colors group-hover:text-brand-teal-700">
          {event.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-6 text-brand-teal-900/70">
          {event.description}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-brand-teal-50 px-5 py-3 text-sm text-brand-teal-900/70">
        <span>
          {formatEventDate(event.startAt)} &middot;{" "}
          {formatEventTime(event.startAt)}
        </span>
        <span className="font-semibold text-brand-teal-900">
          {event.price ? `$${event.price}` : "Free"}
        </span>
      </div>
    </Link>
  );
}
