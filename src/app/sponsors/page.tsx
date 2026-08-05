import type { Metadata } from "next";
import Link from "next/link";
import {
  sponsors,
  sponsorTierLabels,
  type SponsorTier,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Sponsors — PHECA",
};

const tierOrder: SponsorTier[] = ["gold", "silver", "bronze"];

const tierStyles: Record<SponsorTier, string> = {
  gold: "border-brand-orange-200 bg-brand-orange-50",
  silver: "border-brand-teal-200 bg-brand-teal-50",
  bronze: "border-brand-teal-100 bg-white",
};

export default function SponsorsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-sm font-semibold uppercase tracking-wide text-brand-orange-600">
          Sponsors
        </h1>
        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-teal-950 sm:text-4xl">
          Thank you to our sponsors
        </p>
        <p className="mt-4 text-base leading-7 text-brand-teal-900/70">
          PHECA events and programs are made possible by generous support
          from local businesses.
        </p>
      </div>

      <div className="mt-12 space-y-12">
        {tierOrder.map((tier) => {
          const list = sponsors.filter((s) => s.tier === tier);
          if (list.length === 0) return null;
          return (
            <div key={tier}>
              <h2 className="text-lg font-bold text-brand-teal-950">
                {sponsorTierLabels[tier]}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((sponsor) => (
                  <a
                    key={sponsor.name}
                    href={sponsor.website}
                    className={`flex items-center justify-center rounded-2xl border px-6 py-10 text-center text-base font-semibold text-brand-teal-900/80 transition-transform hover:-translate-y-0.5 hover:shadow-md ${tierStyles[tier]}`}
                  >
                    {sponsor.name}
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-16 rounded-2xl bg-brand-teal-950 p-8 text-center sm:p-10">
        <h2 className="text-xl font-bold text-white">
          Interested in sponsoring PHECA?
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-brand-teal-100/70">
          Sponsorships support member events, playgroups, and community
          programs throughout the year.
        </p>
        <Link
          href="/join"
          className="mt-6 inline-block rounded-full bg-brand-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-orange-600"
        >
          Get in touch
        </Link>
      </div>
    </div>
  );
}
