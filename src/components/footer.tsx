import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    heading: "Explore",
    links: [
      { href: "/events", label: "Events" },
      { href: "/calendar", label: "Calendar" },
      { href: "/board", label: "Board" },
      { href: "/sponsors", label: "Sponsors" },
    ],
  },
  {
    heading: "Members",
    links: [
      { href: "/join", label: "Join PHECA" },
      { href: "/login", label: "Member log in" },
      { href: "/directory", label: "Member directory" },
    ],
  },
  {
    heading: "Organization",
    links: [
      { href: "/board", label: "Meet the board" },
      { href: "/sponsors", label: "Become a sponsor" },
      { href: "/admin", label: "Admin console" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-brand-teal-100 bg-brand-teal-950 text-brand-teal-50">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:grid-cols-4">
          <div className="col-span-2 sm:col-span-3 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/pheca-badge.jpg"
                alt="PHECA logo"
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="text-lg font-bold text-white">PHECA</span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-6 text-brand-teal-100/80">
              Preston Hollow Early Childhood Association — supporting
              families, building community.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-sm font-semibold text-white">
                {col.heading}
              </h3>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-brand-teal-100/75 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-brand-teal-100/60">
            &copy; {new Date().getFullYear()} Preston Hollow Early Childhood
            Association. All rights reserved.
          </p>
          <p className="text-xs text-brand-teal-100/60">
            Site skeleton &mdash; content shown is placeholder data.
          </p>
        </div>
      </div>
    </footer>
  );
}
