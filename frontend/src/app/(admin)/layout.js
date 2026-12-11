"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCurrentUser } from "@/hooks/QueryAuth";
import Sidebar from "./components/Sidebar";

export default function AdminLayout({ children }) {
  const router = useRouter();
  const { data: user, isPending, isError } = useCurrentUser();

  useEffect(() => {
    if (!isPending && (isError || !user)) {
      router.replace("/login");
    }
  }, [isError, isPending, router, user]);

  if (isPending || isError || !user) {
    return null;
  }

  return (
    <>
      <Sidebar />
      {children}
    </>
  );
}