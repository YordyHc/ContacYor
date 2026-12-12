"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useLogout } from "@/hooks/QueryAuth";

function getLogoutErrorMessage(error) {
  if (axios.isAxiosError(error)) {
    const backendMessage = error.response?.data?.message;

    return typeof backendMessage === "string"
      ? backendMessage
      : "No se pudo cerrar la sesión.";
  }

  if (error instanceof Error) {
    return "Ocurrió un error inesperado al cerrar la sesión.";
  }

  return "Ocurrió un error inesperado al cerrar la sesión.";
}

export default function SidebarButton() {
  const router = useRouter();
  const logoutMutation = useLogout();

  function handleLogout() {
    logoutMutation.mutate(undefined, {
      onSuccess: () => router.replace("/login"),
    });
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleLogout}
        disabled={logoutMutation.isPending}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-secondary hover:bg-secondary/25 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <path d="M10 17l5-5-5-5M15 12H3M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {logoutMutation.isPending ? "Cerrando sesión..." : "Cerrar sesión"}
      </button>
      {logoutMutation.error && (
        <p role="alert" className="mt-2 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
          {getLogoutErrorMessage(logoutMutation.error)}
        </p>
      )}
    </div>
  );
}