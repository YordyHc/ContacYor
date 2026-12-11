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
    return error.message;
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
    <>
      <button
        type="button"
        onClick={handleLogout}
        disabled={logoutMutation.isPending}
      >
        {logoutMutation.isPending ? "Cerrando sesión..." : "Cerrar sesión"}
      </button>
      {logoutMutation.error && (
        <p role="alert">{getLogoutErrorMessage(logoutMutation.error)}</p>
      )}
    </>
  );
}