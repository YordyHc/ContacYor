import Link from "next/link";

export default function SidebarItem({ href, children }) {
  return (
    <li>
      <Link href={href}>{children}</Link>
    </li>
  );
}