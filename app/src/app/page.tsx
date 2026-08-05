import Image from "next/image";
import Link from "next/link";
import EventCard from "@/components/event-card";
import { sponsors, upcomingEvents } from "@/lib/data";

export default function Home() {
  const featured = upcomingEvents(3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-teal-50 via-brand-cream to-brand-cream" />
        <div className="absolute -top-24 -right-24 -z-10 h-96 w-96 rounded-full bg-brand-teal-100/60 blur-3xl" />
        <div className="absolute top-40 -left-32 -z-10 h-80 w-80 rounded-full bg-brand-orange-100/60 blur-3xl" />

        <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 pb-20 pt-16 text-center sm:px-6 sm:pt-24 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-teal-200 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand-teal-700">
            Preston Hollow Early Childhood Association
          </span>

          <h1 className="max-w-3xl text-balance text-4xl font-bold tracking-tight text-brand-teal-950 sm:text-5xl md:text-6xl">
            Supporting families.{" "}
            <span className="text-brand-orange-500">Building community.</span>
          </h1>

          <p className="max-w-xl text-balance text-lg leading-8 text-brand-teal-900/70">
            PHECA connects early-childhood families in Preston Hollow through
            events, playgroups, and a network of neighbors who&apos;ve been
            there too.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/join"
              className="rounded-full bg-brand-orange-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-orange-500/25 transition-colors hover:bg-brand-orange-600"
            >
              Join PHECA
            </Link>
            <Link
              href="/events"
              className="rounded-full border border-brand-teal-200 bg-white px-7 py-3.5 text-sm font-semibold text-brand-teal-900 transition-colors hover:border-brand-teal-300 hover:bg-brand-teal-50"
            >
              See upcoming events
            </Link>
          </div>

          <Image
            src="/images/pheca-logo-full.png"
            alt="PHECA — Preston Hollow Early Childhood Association: Supporting Families, Building Community"
            width={900}
            height={230}
            className="mt-6 h-auto w-full max-w-2xl"
            priority
          />
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-y border-brand-teal-100 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-10 sm:grid-cols-4 sm:px-6 lg:px-8">
          {[
            ["300+", "member families"],
            ["25+", "events per year"],
            ["15", "years serving Preston Hollow"],
            ["100%", "volunteer-run"],
          ].map(([stat, label]) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-bold text-brand-teal-700 sm:text-4xl">
                {stat}
              </div>
              <div className="mt-1 text-sm text-brand-teal-900/60">
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming events */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-orange-600">
              What&apos;s happening
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-brand-teal-950">
              Upcoming events
            </p>
          </div>
          <Link
            href="/events"
            className="text-sm font-semibold text-brand-teal-700 hover:text-brand-teal-900"
          >
            View all events &rarr;
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </div>
      </section>

      {/* Mission / value props */}
      <section className="bg-brand-teal-950 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {[
              {
                title: "A ready-made village",
                copy: "Meet other families navigating the same early-childhood milestones, right in your neighborhood.",
              },
              {
                title: "A full calendar",
                copy: "From storytime to festivals, there's always something on the calendar for your family.",
              },
              {
                title: "Give back locally",
                copy: "Membership dues and event proceeds go straight back into Preston Hollow early-childhood programs.",
              },
            ].map((item) => (
              <div key={item.title}>
                <div className="h-10 w-10 rounded-lg bg-brand-orange-500" />
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-brand-teal-100/70">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsor strip */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-wide text-brand-teal-900/50">
          Thanks to our sponsors
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {sponsors.slice(0, 6).map((sponsor) => (
            <span
              key={sponsor.name}
              className="text-base font-semibold text-brand-teal-900/40"
            >
              {sponsor.name}
            </span>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link
            href="/sponsors"
            className="text-sm font-semibold text-brand-teal-700 hover:text-brand-teal-900"
          >
            View all sponsors &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}
