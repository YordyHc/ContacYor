"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { FiLogOut } from "react-icons/fi";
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
        <FiLogOut aria-hidden="true" className="h-5 w-5" />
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