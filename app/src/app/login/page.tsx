import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Log in — PHECA",
};

export default function LoginPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-20 sm:px-6">
      <Image
        src="/images/pheca-badge.jpg"
        alt="PHECA logo"
        width={56}
        height={56}
        className="rounded-full"
      />
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-brand-teal-950">
        Welcome back
      </h1>
      <p className="mt-1 text-sm text-brand-teal-900/60">
        Log in to register for members-only events and view the directory.
      </p>

      <form className="mt-8 w-full space-y-5 rounded-2xl border border-brand-teal-100 bg-white p-6 sm:p-8">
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
            Password
          </label>
          <input
            type="password"
            disabled
            placeholder="••••••••"
            className="mt-1.5 w-full rounded-lg border border-brand-teal-100 bg-brand-cream px-3.5 py-2.5 text-sm text-brand-teal-900 placeholder:text-brand-teal-900/30 disabled:cursor-not-allowed"
          />
        </div>
        <button
          type="button"
          disabled
          className="w-full rounded-full bg-brand-teal-700 px-6 py-3 text-sm font-semibold text-white opacity-90 disabled:cursor-not-allowed"
        >
          Log in
        </button>
      </form>

      <p className="mt-6 text-sm text-brand-teal-900/60">
        Not a member yet?{" "}
        <Link href="/join" className="font-semibold text-brand-teal-700">
          Join PHECA
        </Link>
      </p>
      <p className="mt-1 text-xs text-brand-teal-900/40">
        Auth isn&apos;t wired up in this skeleton yet.
      </p>
    </div>
  );
}
