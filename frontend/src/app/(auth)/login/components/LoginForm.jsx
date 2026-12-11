"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { SubmitButton } from "@/components/Button";
import {
  EmailInput,
  PasswordInput,
} from "@/components/Inputs";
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
    return error.message;
  }

  return typeof error === "string"
    ? error
    : "Ocurrió un error inesperado al iniciar sesión.";
}

export default function LoginForm() {
  const [validationMessage, setValidationMessage] = useState("");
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

  const errorMessage = validationMessage
    || (loginMutation.error && getLoginErrorMessage(loginMutation.error));

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="login-email">Correo electrónico</label>
      <EmailInput
        id="login-email"
        name="email"
        autoComplete="email"
        required
      />

      <label htmlFor="login-password">Contraseña</label>
      <PasswordInput
        id="login-password"
        name="password"
        autoComplete="current-password"
        required
      />

      <SubmitButton disabled={loginMutation.isPending}>
        {loginMutation.isPending ? "Iniciando sesión..." : "Iniciar sesión"}
      </SubmitButton>

      {errorMessage && <p role="alert">{errorMessage}</p>}
      {loginMutation.isSuccess && (
        <p role="status">Inicio de sesión exitoso.</p>
      )}
    </form>
  );
}