"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useCurrentUser } from "@/hooks/QueryAuth";
import Sidebar from "./components/Sidebar";

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: user, isPending, isError } = useCurrentUser();
  const isAdmin = user?.role?.name === "admin";
  const isUsersPage =
    pathname === "/users" || pathname.startsWith("/users/");

  useEffect(() => {
    if (!isPending && (isError || !user)) {
      router.replace("/login");
    } else if (!isPending && isUsersPage && !isAdmin) {
      router.replace("/contacts");
    }
  }, [isAdmin, isError, isPending, isUsersPage, router, user]);

  if (isPending || isError || !user || (isUsersPage && !isAdmin)) {
    return null;
  }

  return (
    <div className="flex min-h-svh flex-col bg-slate-50 md:flex-row">
      <Sidebar isAdmin={isAdmin} />
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}