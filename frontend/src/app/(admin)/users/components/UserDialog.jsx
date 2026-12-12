"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import { useCreateUser } from "@/hooks/QueryUsers";

const inputClassName =
  "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10";
const labelClassName = "block text-sm font-medium text-slate-700";
const buttonClassName =
  "rounded-lg px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-60";

function getErrorMessage(error) {
  const responseData = error?.response?.data;
  const validationErrors = responseData?.errors;

  if (validationErrors) {
    return Object.values(validationErrors).flat().join(" ");
  }

  if (typeof responseData?.message === "string") {
    return responseData.message;
  }

  if (error?.request) {
    return "No se pudo conectar con el servidor.";
  }

  return "Ocurrió un error al crear el usuario.";
}

export default function UserDialog({ onClose, onCreated }) {
  const createUserMutation = useCreateUser();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    createUserMutation.mutate(form, {
      onSuccess: () => {
        onCreated();
        onClose();
      },
    });
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      title="Crear usuario"
      size="md"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className={`${buttonClassName} border border-slate-300 text-slate-700 hover:bg-slate-50`}
          >
            Cancelar
          </button>
          <button
            type="submit"
            form="user-form"
            disabled={createUserMutation.isPending}
            className={`${buttonClassName} bg-primary text-white hover:bg-primary/90`}
          >
            {createUserMutation.isPending ? "Creando..." : "Crear usuario"}
          </button>
        </>
      }
    >
      <form id="user-form" onSubmit={handleSubmit} className="space-y-4">
        <label className={labelClassName}>
          Nombre
          <input
            className={inputClassName}
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            maxLength={150}
            autoComplete="name"
            required
          />
        </label>
        <label className={labelClassName}>
          Correo electrónico
          <input
            type="email"
            className={inputClassName}
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            maxLength={255}
            autoComplete="email"
            required
          />
        </label>
        <label className={labelClassName}>
          Contraseña
          <input
            type="password"
            className={inputClassName}
            value={form.password}
            onChange={(event) => updateField("password", event.target.value)}
            minLength={8}
            autoComplete="new-password"
            required
          />
        </label>
        <label className={labelClassName}>
          Rol
          <select
            className={inputClassName}
            value={form.role}
            onChange={(event) => updateField("role", event.target.value)}
            required
          >
            <option value="user">Usuario</option>
            <option value="admin">Administrador</option>
          </select>
        </label>
        {createUserMutation.error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
          >
            {getErrorMessage(createUserMutation.error)}
          </p>
        )}
      </form>
    </Modal>
  );
}
