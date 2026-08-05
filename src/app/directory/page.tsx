import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Directory — PHECA",
};

export default function DirectoryPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-teal-50 text-brand-teal-700">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V7a4 4 0 1 1 8 0v4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-brand-teal-950">
        Member Directory
      </h1>
      <p className="mt-3 text-base leading-7 text-brand-teal-900/70">
        The directory is members-only. Log in with an active membership to
        search and connect with other PHECA families.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href="/login"
          className="rounded-full bg-brand-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-teal-800"
        >
          Log in
        </Link>
        <Link
          href="/join"
          className="rounded-full border border-brand-teal-200 bg-white px-6 py-3 text-sm font-semibold text-brand-teal-900 hover:bg-brand-teal-50"
        >
          Join PHECA
        </Link>
      </div>
    </div>
  );
}
