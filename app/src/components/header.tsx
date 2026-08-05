"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/events", label: "Events" },
  { href: "/calendar", label: "Calendar" },
  { href: "/board", label: "Board" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/directory", label: "Directory" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-teal-100/80 bg-brand-cream/90 backdrop-blur supports-[backdrop-filter]:bg-brand-cream/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 shrink-0" onClick={() => setOpen(false)}>
          <Image
            src="/images/pheca-badge.jpg"
            alt="PHECA logo"
            width={36}
            height={36}
            className="rounded-full ring-1 ring-black/5"
            priority
          />
          <span className="flex flex-col leading-tight">
            <span className="text-base font-bold tracking-tight text-brand-teal-900">
              PHECA
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wide text-brand-orange-600">
              Preston Hollow
            </span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-brand-teal-50 text-brand-teal-700"
                    : "text-brand-teal-900/70 hover:bg-brand-teal-50 hover:text-brand-teal-700"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Link
            href="/login"
            className="rounded-full px-4 py-2 text-sm font-medium text-brand-teal-900/70 transition-colors hover:text-brand-teal-700"
          >
            Log in
          </Link>
          <Link
            href="/join"
            className="rounded-full bg-brand-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-brand-orange-500/30 transition-colors hover:bg-brand-orange-600"
          >
            Join PHECA
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-brand-teal-900 hover:bg-brand-teal-50"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-brand-teal-100 bg-brand-cream px-4 pb-4 pt-2">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-brand-teal-900/80 hover:bg-brand-teal-50"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2 border-t border-brand-teal-100 pt-3">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-full border border-brand-teal-200 px-4 py-2 text-center text-sm font-medium text-brand-teal-900"
              >
                Log in
              </Link>
              <Link
                href="/join"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-full bg-brand-orange-500 px-4 py-2 text-center text-sm font-semibold text-white"
              >
                Join PHECA
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
