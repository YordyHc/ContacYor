"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiTrash2, FiUser, FiUsers } from "react-icons/fi";

const icons = {
  contacts: FiUser,
  trash: FiTrash2,
  users: FiUsers,
};

export default function SidebarItem({ href, children, icon, onNavigate }) {
  const pathname = usePathname();
  const isActive =
    pathname === href ||
    (pathname === "/" && href === "/contacts");
  const Icon = icons[icon] ?? FiUser;

  return (
    <li className="md:flex-none">
      <Link
        href={href}
        aria-current={isActive ? "page" : undefined}
        onClick={onNavigate}
        className={`group flex h-11 items-center justify-start gap-3 rounded-2xl px-3 text-sm font-semibold transition-all md:w-full md:px-4 ${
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
          <Icon aria-hidden="true" className="h-5 w-5" />
        </span>
        <span>{children}</span>
      </Link>
    </li>
  );
}
