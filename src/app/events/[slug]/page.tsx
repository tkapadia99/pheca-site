import Link from "next/link";
import { notFound } from "next/navigation";
import {
  events,
  formatEventDate,
  formatEventTime,
  getEventBySlug,
} from "@/lib/data";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export default async function EventDetailPage(
  props: PageProps<"/events/[slug]">
) {
  const { slug } = await props.params;
  const event = getEventBySlug(slug);

  if (!event) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Link
        href="/events"
        className="text-sm font-semibold text-brand-teal-700 hover:text-brand-teal-900"
      >
        &larr; All events
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {event.visibility === "members_only" && (
          <span className="rounded-full bg-brand-orange-50 px-3 py-1 text-xs font-semibold text-brand-orange-700">
            Members only
          </span>
        )}
        <span className="rounded-full bg-brand-teal-50 px-3 py-1 text-xs font-semibold text-brand-teal-700">
          {event.eventType}
        </span>
      </div>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-brand-teal-950 sm:text-4xl">
        {event.title}
      </h1>

      <div className="mt-8 grid grid-cols-1 gap-6 rounded-2xl border border-brand-teal-100 bg-white p-6 sm:grid-cols-3">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-brand-teal-900/50">
            Date &amp; time
          </div>
          <div className="mt-1 text-sm font-medium text-brand-teal-950">
            {formatEventDate(event.startAt)}
          </div>
          <div className="text-sm text-brand-teal-900/70">
            {formatEventTime(event.startAt)} &ndash;{" "}
            {formatEventTime(event.endAt)}
          </div>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-brand-teal-900/50">
            Location
          </div>
          <div className="mt-1 text-sm font-medium text-brand-teal-950">
            {event.location}
          </div>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-brand-teal-900/50">
            Price
          </div>
          <div className="mt-1 text-sm font-medium text-brand-teal-950">
            {event.price ? `$${event.price} per registration` : "Free"}
          </div>
          {event.capacity && (
            <div className="text-sm text-brand-teal-900/70">
              Capacity: {event.capacity}
            </div>
          )}
        </div>
      </div>

      <p className="mt-8 text-base leading-7 text-brand-teal-900/80">
        {event.description}
      </p>

      <div className="mt-10 rounded-2xl bg-brand-teal-950 p-6 sm:flex sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-white">
            {event.visibility === "members_only"
              ? "Members only — log in to register"
              : "Registration"}
          </p>
          <p className="mt-1 text-sm text-brand-teal-100/70">
            {event.visibility === "members_only"
              ? "Active and grace-period members can register for this event."
              : "Open to the public — no membership required."}
          </p>
        </div>
        <button
          type="button"
          disabled
          className="mt-4 w-full shrink-0 rounded-full bg-brand-orange-500 px-6 py-3 text-sm font-semibold text-white opacity-90 sm:mt-0 sm:w-auto"
        >
          {event.visibility === "members_only" ? "Log in to register" : "Register"}
        </button>
      </div>
      <p className="mt-3 text-xs text-brand-teal-900/50">
        Registration is disabled in this skeleton &mdash; payments and auth
        come in a later phase.
      </p>
    </div>
  );
}
