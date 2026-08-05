import type { Metadata } from "next";
import { boardMembers } from "@/lib/data";

export const metadata: Metadata = {
  title: "Board — PHECA",
};

const avatarPalette = [
  "bg-brand-teal-500",
  "bg-brand-orange-500",
  "bg-brand-teal-700",
  "bg-brand-orange-600",
];

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("");
}

export default function BoardPage() {
  const sorted = [...boardMembers].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-sm font-semibold uppercase tracking-wide text-brand-orange-600">
          Our Board
        </h1>
        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-teal-950 sm:text-4xl">
          The volunteers behind PHECA
        </p>
        <p className="mt-4 text-base leading-7 text-brand-teal-900/70">
          PHECA is entirely volunteer-run by families in the neighborhood.
          Meet this year&apos;s board.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((member, i) => (
          <div
            key={member.name}
            className="rounded-2xl border border-brand-teal-100 bg-white p-6"
          >
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold text-white ${
                avatarPalette[i % avatarPalette.length]
              }`}
            >
              {initials(member.name)}
            </div>
            <h3 className="mt-4 text-lg font-semibold text-brand-teal-950">
              {member.name}
            </h3>
            <p className="text-sm font-medium text-brand-orange-600">
              {member.title}
            </p>
            <p className="mt-3 text-sm leading-6 text-brand-teal-900/70">
              {member.bio}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
