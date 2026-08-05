import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Join — PHECA",
};

const membershipTypes = [
  { name: "Individual", price: "$35/yr", copy: "One parent or guardian" },
  { name: "Family", price: "$50/yr", copy: "Whole household, most popular" },
  { name: "School Partner", price: "$100/yr", copy: "For local schools & providers" },
];

export default function JoinPage() {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
      <div>
        <h1 className="text-sm font-semibold uppercase tracking-wide text-brand-orange-600">
          Join PHECA
        </h1>
        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-teal-950 sm:text-4xl">
          Become a member
        </p>
        <p className="mt-4 text-base leading-7 text-brand-teal-900/70">
          Membership gets your family access to members-only events, the
          member directory, and discounted pricing on paid events &mdash; all
          to support early-childhood families in Preston Hollow.
        </p>

        <div className="mt-8 space-y-4">
          {membershipTypes.map((tier) => (
            <div
              key={tier.name}
              className="flex items-center justify-between rounded-2xl border border-brand-teal-100 bg-white p-5"
            >
              <div>
                <p className="font-semibold text-brand-teal-950">
                  {tier.name}
                </p>
                <p className="text-sm text-brand-teal-900/60">{tier.copy}</p>
              </div>
              <span className="text-lg font-bold text-brand-teal-700">
                {tier.price}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm text-brand-teal-900/60">
          Membership is annual with no auto-renewal &mdash; we&apos;ll email
          you when it&apos;s time to renew, with a grace period so you never
          lose access overnight.
        </p>
      </div>

      <div className="rounded-2xl border border-brand-teal-100 bg-white p-6 sm:p-8">
        <h2 className="text-lg font-bold text-brand-teal-950">
          Membership application
        </h2>
        <form className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-brand-teal-900">
                First name
              </label>
              <input
                type="text"
                disabled
                placeholder="Jane"
                className="mt-1.5 w-full rounded-lg border border-brand-teal-100 bg-brand-cream px-3.5 py-2.5 text-sm text-brand-teal-900 placeholder:text-brand-teal-900/30 disabled:cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-teal-900">
                Last name
              </label>
              <input
                type="text"
                disabled
                placeholder="Doe"
                className="mt-1.5 w-full rounded-lg border border-brand-teal-100 bg-brand-cream px-3.5 py-2.5 text-sm text-brand-teal-900 placeholder:text-brand-teal-900/30 disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-brand-teal-900">
              Email
            </label>
            <input
              type="email"
              disabled
              placeholder="jane@example.com"
              className="mt-1.5 w-full rounded-lg border border-brand-teal-100 bg-brand-cream px-3.5 py-2.5 text-sm text-brand-teal-900 placeholder:text-brand-teal-900/30 disabled:cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-brand-teal-900">
              Phone
            </label>
            <input
              type="tel"
              disabled
              placeholder="(214) 555-0100"
              className="mt-1.5 w-full rounded-lg border border-brand-teal-100 bg-brand-cream px-3.5 py-2.5 text-sm text-brand-teal-900 placeholder:text-brand-teal-900/30 disabled:cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-brand-teal-900">
              Membership type
            </label>
            <select
              disabled
              className="mt-1.5 w-full rounded-lg border border-brand-teal-100 bg-brand-cream px-3.5 py-2.5 text-sm text-brand-teal-900 disabled:cursor-not-allowed"
            >
              {membershipTypes.map((t) => (
                <option key={t.name}>{t.name}</option>
              ))}
            </select>
          </div>

          <button
            type="button"
            disabled
            className="w-full rounded-full bg-brand-orange-500 px-6 py-3 text-sm font-semibold text-white opacity-90 disabled:cursor-not-allowed"
          >
            Continue to payment
          </button>
          <p className="text-center text-xs text-brand-teal-900/50">
            Form is disabled in this skeleton &mdash; Stripe checkout comes in
            a later phase.
          </p>
        </form>
      </div>
    </div>
  );
}
