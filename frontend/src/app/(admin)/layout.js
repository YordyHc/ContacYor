"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCurrentUser } from "@/hooks/QueryAuth";

export default function AdminLayout({ children }) {
  const router = useRouter();
  const { data: user, isPending, isError, error } = useCurrentUser();

  useEffect(() => {
    if (!isPending && !isError && !user) {
      router.replace("/login");
    }
  }, [isError, isPending, router, user]);

  if (isPending) {
    return <p>Verificando sesión...</p>;
  }

  if (isError) {
    return (
      <p role="alert">
        No se pudo verificar la sesión:{" "}
        {error instanceof Error ? error.message : "error desconocido"}
      </p>
    );
  }

  if (!user) {
    return null;
  }

  return children;
}