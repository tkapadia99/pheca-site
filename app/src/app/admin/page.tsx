import type { Metadata } from "next";
import { boardMembers, events, sponsors } from "@/lib/data";

export const metadata: Metadata = {
  title: "Admin — PHECA",
};

const navSections = [
  { label: "Overview", active: true },
  { label: "Events" },
  { label: "Members" },
  { label: "Email campaigns" },
  { label: "Sponsors" },
  { label: "Board" },
];

const stats = [
  { label: "Active members", value: "312" },
  { label: "In grace period", value: "18" },
  { label: "Upcoming events", value: String(events.length) },
  { label: "Sponsors", value: String(sponsors.length) },
];

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-brand-orange-200 bg-brand-orange-50 px-5 py-3 text-sm text-brand-orange-800">
        This is a placeholder preview of the admin console layout &mdash;
        role-gating, real data, and CRUD actions come in a later build phase.
      </div>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        <aside className="lg:w-56 shrink-0">
          <nav className="flex flex-row gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
            {navSections.map((s) => (
              <span
                key={s.label}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                  s.active
                    ? "bg-brand-teal-700 text-white"
                    : "text-brand-teal-900/60"
                }`}
              >
                {s.label}
              </span>
            ))}
          </nav>
        </aside>

        <div className="flex-1">
          <h1 className="text-2xl font-bold tracking-tight text-brand-teal-950">
            Overview
          </h1>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-brand-teal-100 bg-white p-5"
              >
                <div className="text-2xl font-bold text-brand-teal-950">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-brand-teal-900/60">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-brand-teal-100 bg-white">
            <div className="flex items-center justify-between border-b border-brand-teal-100 px-5 py-4">
              <h2 className="text-sm font-semibold text-brand-teal-950">
                Upcoming events
              </h2>
              <span className="rounded-full bg-brand-teal-50 px-3 py-1 text-xs font-semibold text-brand-teal-700">
                + New event
              </span>
            </div>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-wide text-brand-teal-900/50">
                  <th className="px-5 py-3 font-medium">Event</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Visibility</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {events.slice(0, 5).map((e) => (
                  <tr key={e.slug} className="border-t border-brand-teal-50">
                    <td className="px-5 py-3 font-medium text-brand-teal-950">
                      {e.title}
                    </td>
                    <td className="px-5 py-3 text-brand-teal-900/70">
                      {new Date(e.startAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                    <td className="px-5 py-3 text-brand-teal-900/70">
                      {e.visibility === "members_only"
                        ? "Members only"
                        : "Public"}
                    </td>
                    <td className="px-5 py-3">
                      <span className="rounded-full bg-brand-teal-50 px-2.5 py-1 text-xs font-semibold text-brand-teal-700">
                        Published
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 rounded-2xl border border-brand-teal-100 bg-white p-5">
            <h2 className="text-sm font-semibold text-brand-teal-950">
              Board roster ({boardMembers.length})
            </h2>
            <p className="mt-1 text-sm text-brand-teal-900/60">
              CRUD for board &amp; sponsor entries will live here so the
              public pages update without a code deploy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
