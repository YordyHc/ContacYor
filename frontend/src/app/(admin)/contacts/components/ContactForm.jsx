"use client";

import { useState } from "react";

const inputClassName =
  "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10";
const labelClassName = "block text-sm font-medium text-slate-700";

function getInitialForm(contact) {
  if (!contact) {
    return {
      dni: "",
      first_name: "",
      last_name: "",
      photo_path: "",
      phones: [],
      emails: [],
      types: [],
    };
  }

  return {
    dni: contact.dni,
    first_name: contact.first_name,
    last_name: contact.last_name,
    photo_path: contact.photo_path ?? "",
    phones: contact.phones.map(({ phone, label, is_primary }) => ({
      phone,
      label: label ?? "",
      is_primary,
    })),
    emails: contact.emails.map(({ email, label, is_primary }) => ({
      email,
      label: label ?? "",
      is_primary,
    })),
    types: contact.types.map(({ id }) => String(id)),
  };
}

export default function ContactForm({
  contact,
  types,
  isPending,
  onSubmit,
}) {
  const [form, setForm] = useState(() => getInitialForm(contact));
  const [formMessage, setFormMessage] = useState("");

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function updateMethod(field, index, key, value) {
    setForm((current) => ({
      ...current,
      [field]: current[field].map((method, methodIndex) =>
        methodIndex === index ? { ...method, [key]: value } : method,
      ),
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setFormMessage("");

    const phones = form.phones
      .filter((method) => method.phone.trim() || method.label.trim())
      .map((method) => ({
        phone: method.phone.trim(),
        label: method.label.trim() || null,
        is_primary: method.is_primary,
      }));
    const emails = form.emails
      .filter((method) => method.email.trim() || method.label.trim())
      .map((method) => ({
        email: method.email.trim(),
        label: method.label.trim() || null,
        is_primary: method.is_primary,
      }));

    if (phones.length === 0 && emails.length === 0) {
      setFormMessage("Agrega al menos un teléfono o un correo electrónico.");
      return;
    }

    if (form.types.length === 0) {
      setFormMessage("Selecciona al menos un tipo de contacto.");
      return;
    }

    onSubmit({
      dni: form.dni.trim(),
      first_name: form.first_name.trim(),
      last_name: form.last_name.trim(),
      photo_path: form.photo_path.trim() || null,
      phones,
      emails,
      types: form.types.map(Number),
    });
  }

  return (
    <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClassName}>
          DNI
          <input
            className={inputClassName}
            value={form.dni}
            onChange={(event) => updateField("dni", event.target.value)}
            inputMode="numeric"
            pattern="[0-9]{8}"
            maxLength={8}
            required
          />
        </label>
        <label className={labelClassName}>
          Ruta de la foto
          <input
            className={inputClassName}
            value={form.photo_path}
            onChange={(event) => updateField("photo_path", event.target.value)}
            maxLength={255}
          />
        </label>
        <label className={labelClassName}>
          Nombre
          <input
            className={inputClassName}
            value={form.first_name}
            onChange={(event) => updateField("first_name", event.target.value)}
            maxLength={100}
            required
          />
        </label>
        <label className={labelClassName}>
          Apellidos
          <input
            className={inputClassName}
            value={form.last_name}
            onChange={(event) => updateField("last_name", event.target.value)}
            maxLength={150}
            required
          />
        </label>
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-slate-900">
          Teléfonos
        </legend>
        {form.phones.map((phone, index) => (
          <div
            key={`phone-${index}`}
            className="grid gap-3 rounded-lg border border-slate-200 p-3 sm:grid-cols-[1fr_1fr_auto]"
          >
            <label className={labelClassName}>
              Número
              <input
                type="tel"
                className={inputClassName}
                value={phone.phone}
                onChange={(event) =>
                  updateMethod("phones", index, "phone", event.target.value)
                }
                maxLength={9}
                required
              />
            </label>
            <label className={labelClassName}>
              Etiqueta
              <input
                className={inputClassName}
                value={phone.label}
                onChange={(event) =>
                  updateMethod("phones", index, "label", event.target.value)
                }
                maxLength={30}
              />
            </label>
            <div className="flex items-end gap-3">
              <label className="flex items-center gap-2 pb-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={phone.is_primary}
                  onChange={(event) =>
                    updateMethod(
                      "phones",
                      index,
                      "is_primary",
                      event.target.checked,
                    )
                  }
                />
                Principal
              </label>
              <button
                type="button"
                onClick={() =>
                  updateField(
                    "phones",
                    form.phones.filter((_, phoneIndex) => phoneIndex !== index),
                  )
                }
                className="pb-2 text-sm font-medium text-red-600 hover:text-red-700"
              >
                Quitar
              </button>
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={() =>
            updateField("phones", [
              ...form.phones,
              { phone: "", label: "", is_primary: false },
            ])
          }
          className="text-sm font-medium text-primary hover:underline"
        >
          + Agregar teléfono
        </button>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-slate-900">
          Correos electrónicos
        </legend>
        {form.emails.map((email, index) => (
          <div
            key={`email-${index}`}
            className="grid gap-3 rounded-lg border border-slate-200 p-3 sm:grid-cols-[1fr_1fr_auto]"
          >
            <label className={labelClassName}>
              Correo electrónico
              <input
                type="email"
                className={inputClassName}
                value={email.email}
                onChange={(event) =>
                  updateMethod("emails", index, "email", event.target.value)
                }
                maxLength={255}
                required
              />
            </label>
            <label className={labelClassName}>
              Etiqueta
              <input
                className={inputClassName}
                value={email.label}
                onChange={(event) =>
                  updateMethod("emails", index, "label", event.target.value)
                }
                maxLength={30}
              />
            </label>
            <div className="flex items-end gap-3">
              <label className="flex items-center gap-2 pb-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={email.is_primary}
                  onChange={(event) =>
                    updateMethod(
                      "emails",
                      index,
                      "is_primary",
                      event.target.checked,
                    )
                  }
                />
                Principal
              </label>
              <button
                type="button"
                onClick={() =>
                  updateField(
                    "emails",
                    form.emails.filter((_, emailIndex) => emailIndex !== index),
                  )
                }
                className="pb-2 text-sm font-medium text-red-600 hover:text-red-700"
              >
                Quitar
              </button>
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={() =>
            updateField("emails", [
              ...form.emails,
              { email: "", label: "", is_primary: false },
            ])
          }
          className="text-sm font-medium text-primary hover:underline"
        >
          + Agregar correo
        </button>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-slate-900">
          Tipos de contacto
        </legend>
        <div className="flex flex-wrap gap-4">
          {types.map((type) => (
            <label
              key={type.id}
              className="flex items-center gap-2 text-sm text-slate-700"
            >
              <input
                type="checkbox"
                checked={form.types.includes(String(type.id))}
                onChange={(event) =>
                  updateField(
                    "types",
                    event.target.checked
                      ? [...form.types, String(type.id)]
                      : form.types.filter((id) => id !== String(type.id)),
                  )
                }
              />
              {type.name}
            </label>
          ))}
        </div>
      </fieldset>

      {formMessage && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {formMessage}
        </p>
      )}
      {isPending && (
        <p role="status" className="text-sm text-slate-500">
          Guardando contacto...
        </p>
      )}
    </form>
  );
}
