"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { SubmitButton } from "@/components/Button";
import { EmailInput, Input } from "@/components/Inputs";
import { useLogin } from "@/hooks/QueryAuth";

function getLoginErrorMessage(error) {
  if (axios.isAxiosError(error)) {
    const backendMessage = error.response?.data?.message;

    if (typeof backendMessage === "string") {
      return backendMessage;
    }

    return error.response
      ? "No se pudo iniciar sesión. Revisa las credenciales e inténtalo de nuevo."
      : "No se pudo conectar con el servidor. Inténtalo de nuevo.";
  }

  if (error instanceof Error) {
    return "Ocurrió un error inesperado al iniciar sesión.";
  }

  return "Ocurrió un error inesperado al iniciar sesión.";
}

export default function LoginForm() {
  const [validationMessage, setValidationMessage] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const loginMutation = useLogin();
  const router = useRouter();

  function handleSubmit(event) {
    event.preventDefault();
    setValidationMessage("");
    loginMutation.reset();

    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    if (typeof email !== "string" || typeof password !== "string") {
      setValidationMessage("Ingresa un correo electrónico y una contraseña.");
      return;
    }

    loginMutation.mutate(
      { email, password },
      { onSuccess: () => router.replace("/") },
    );
  }

  const errorMessage =
    validationMessage ||
    (loginMutation.error && getLoginErrorMessage(loginMutation.error));

  return (
    <form
      onSubmit={handleSubmit}
      className="min-w-0 w-full max-w-[420px]"
      noValidate
    >
      <h1 className="mb-6 text-[32px] font-semibold tracking-[-0.04em] text-slate-950">
        Iniciar sesión
      </h1>

      <label
        htmlFor="login-email"
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        Correo electrónico
      </label>
      <EmailInput
        id="login-email"
        name="email"
        autoComplete="email"
        required
        placeholder="Correo electrónico"
        className="mb-3 h-10 w-full rounded-2xl border border-transparent bg-slate-100 px-5 text-[15px] text-slate-950 placeholder:text-slate-400 transition-colors focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10"
      />

      <label
        htmlFor="login-password"
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        Contraseña
      </label>
      <div className="relative mb-3">
        <Input
          id="login-password"
          name="password"
          type={isPasswordVisible ? "text" : "password"}
          autoComplete="current-password"
          required
          placeholder="Contraseña"
          className="h-10 w-full rounded-2xl border border-transparent bg-slate-100 px-5 pr-12 text-[15px] text-slate-950 placeholder:text-slate-400 transition-colors focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10"
        />
        <button
          type="button"
          aria-label={
            isPasswordVisible ? "Ocultar contraseña" : "Mostrar contraseña"
          }
          aria-controls="login-password"
          aria-pressed={isPasswordVisible}
          onClick={() => setIsPasswordVisible((isVisible) => !isVisible)}
          className="absolute inset-y-0 right-0 inline-flex w-11 items-center justify-center rounded-r-2xl text-slate-500 transition hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
        >
          {isPasswordVisible ? (
            <FiEyeOff aria-hidden="true" className="h-5 w-5" />
          ) : (
            <FiEye aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </div>

      <SubmitButton
        disabled={loginMutation.isPending}
        className="h-14 w-full rounded-2xl bg-primary text-[15px] font-semibold text-white transition hover:-translate-y-px hover:bg-[#1302d1] hover:shadow-[0_12px_24px_rgba(23,4,246,0.22)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loginMutation.isPending ? "Iniciando sesión..." : "Iniciar sesión"}
      </SubmitButton>

      {errorMessage && (
        <p
          role="alert"
          className="mt-4 min-w-0 max-w-full break-words rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errorMessage}
        </p>
      )}
      {loginMutation.isSuccess && (
        <p
          role="status"
          className="mt-4 min-w-0 max-w-full break-words rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          Inicio de sesión exitoso.
        </p>
      )}
    </form>
  );
}
