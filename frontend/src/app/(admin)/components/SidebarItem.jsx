"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function SidebarIcon({ icon }) {
  if (icon === "trash") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <path d="M3 6h18M8 6V4h8v2m3 0-.8 14H5.8L5 6m5 4v6m4-6v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (icon === "users") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
      <path d="M16 21v-1.5A3.5 3.5 0 0 0 12.5 16h-7A3.5 3.5 0 0 0 2 19.5V21M9 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM22 21v-1.5a3.5 3.5 0 0 0-2.7-3.41M16.7 2.12a5 5 0 0 1 0 9.76" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SidebarItem({ href, children, icon }) {
  const pathname = usePathname();
  const isActive =
    pathname === href ||
    (pathname === "/" && href === "/contacts");

  return (
    <li className="flex-1 md:flex-none">
      <Link
        href={href}
        aria-current={isActive ? "page" : undefined}
        className={`group flex h-11 items-center justify-center gap-3 rounded-2xl px-3 text-sm font-semibold transition-all md:w-full md:justify-start md:px-4 ${
          isActive
            ? "bg-primary text-white shadow-[0_10px_24px_rgba(23,4,246,0.18)]"
            : "text-slate-600 hover:bg-slate-100 hover:text-primary"
        }`}
      >
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${
            isActive ? "bg-white/15" : "bg-slate-100 group-hover:bg-white"
          }`}
        >
          <SidebarIcon icon={icon} />
        </span>
        <span>{children}</span>
      </Link>
    </li>
  );
}