"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const inputClassName =
  "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10";
const labelClassName = "block text-sm font-medium text-slate-700";

function getInitialForm(contact) {
  if (!contact) {
    return {
      dni: "",
      first_name: "",
      last_name: "",
      phones: [],
      emails: [],
      types: [],
    };
  }

  return {
    dni: contact.dni,
    first_name: contact.first_name,
    last_name: contact.last_name,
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

export default function ContactForm({ contact, types, isPending, onSubmit }) {
  const [form, setForm] = useState(() => getInitialForm(contact));
  const [formMessage, setFormMessage] = useState("");
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState(null);
  const [isDraggingPhoto, setIsDraggingPhoto] = useState(false);

  useEffect(() => {
    return () => {
      if (photoPreviewUrl) {
        URL.revokeObjectURL(photoPreviewUrl);
      }
    };
  }, [photoPreviewUrl]);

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

  async function selectPhoto(file, inputElement = null) {
    setFormMessage("");

    if (!file) {
      return;
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setPhotoFile(null);
      setPhotoPreviewUrl(null);
      setFormMessage("La imagen debe estar en formato JPG, JPEG, PNG o WebP.");
      if (inputElement) inputElement.value = "";
      return;
    }

    if (file.size < 1024 || file.size > 5 * 1024 * 1024) {
      setPhotoFile(null);
      setPhotoPreviewUrl(null);
      setFormMessage("La imagen debe pesar entre 1 KB y 5 MB.");
      if (inputElement) inputElement.value = "";
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    try {
      const dimensions = await new Promise((resolve, reject) => {
        const image = new window.Image();
        image.onload = () =>
          resolve({ width: image.naturalWidth, height: image.naturalHeight });
        image.onerror = () => reject(new Error("No se pudo leer la imagen."));
        image.src = imageUrl;
      });

      if (
        dimensions.width < 100 ||
        dimensions.height < 100 ||
        dimensions.width > 4096 ||
        dimensions.height > 4096
      ) {
        setPhotoFile(null);
        setPhotoPreviewUrl(null);
        setFormMessage(
          "La imagen debe medir entre 100×100 y 4096×4096 píxeles.",
        );
        if (inputElement) inputElement.value = "";
        return;
      }

      setPhotoFile(file);
      setPhotoPreviewUrl(URL.createObjectURL(file));
    } catch {
      setPhotoFile(null);
      setPhotoPreviewUrl(null);
      setFormMessage("No se pudo leer el archivo de imagen seleccionado.");
      if (inputElement) inputElement.value = "";
    } finally {
      URL.revokeObjectURL(imageUrl);
    }
  }

  function handlePhotoChange(event) {
    void selectPhoto(event.currentTarget.files?.[0], event.currentTarget);
  }

  function handlePhotoDrop(event) {
    event.preventDefault();
    setIsDraggingPhoto(false);

    if (isPending) {
      return;
    }

    const files = event.dataTransfer.files;

    if (files.length > 1) {
      setFormMessage("Arrastra una sola imagen para la foto del contacto.");
      return;
    }

    void selectPhoto(files[0]);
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

    onSubmit(
      {
        dni: form.dni.trim(),
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        phones,
        emails,
        types: form.types.map(Number),
      },
      photoFile,
    );
  }

  const displayedPhotoUrl = photoPreviewUrl || contact?.photo_url;

  return (
    <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
      <div className="grid items-start gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(260px,320px)]">
        <div className="space-y-4">
          <label className={labelClassName}>
            Nombre
            <input
              className={inputClassName}
              value={form.first_name}
              onChange={(event) =>
                updateField("first_name", event.target.value)
              }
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
        </div>

        <div
          onDragOver={(event) => {
            event.preventDefault();
            if (!isPending) setIsDraggingPhoto(true);
          }}
          onDragLeave={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsDraggingPhoto(false);
            }
          }}
          onDrop={handlePhotoDrop}
          className={`flex flex-col gap-2 rounded-lg border border-dashed p-3 transition-colors ${
            isDraggingPhoto ? "border-primary bg-primary/5" : "border-slate-300"
          }`}
        >
          <div>
            <p className={labelClassName}>
              Foto del contacto
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Arrastra aquí o selecciónala desde tu dispositivo.
            </p>
          </div>
          <div className="flex w-full items-center gap-3">
            <div className="min-w-0 flex-1">
              <div className="space-y-1 text-xs text-slate-500">
                <p>JPG, PNG o WebP</p>
                <p>de 1 KB a 5 MB</p>
                <p>100×100 a 4096×4096 px</p>
              </div>
            </div>
            <div className="aspect-square w-[110px] shrink-0 overflow-hidden rounded-xl bg-slate-100">
              {displayedPhotoUrl ? (
                <Image
                  src={displayedPhotoUrl}
                  alt={`Foto de ${form.first_name || "contacto"}`}
                  width={110}
                  height={110}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm text-slate-500">
                  Sin foto
                </div>
              )}
            </div>
          </div>
          <div className="flex min-w-0 items-center gap-3">
            <input
              id="contact-photo"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handlePhotoChange}
              disabled={isPending}
              className="peer sr-only"
            />
            <label
              htmlFor="contact-photo"
              aria-disabled={isPending}
              className={`inline-flex shrink-0 rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-primary ${
                isPending ? "pointer-events-none opacity-60" : "cursor-pointer"
              }`}
            >
              Seleccionar imagen
            </label>
            {photoFile && (
              <span
                title={photoFile.name}
                className="min-w-0 truncate text-sm text-slate-600"
              >
                {photoFile.name}
              </span>
            )}
          </div>
          {photoFile && (
            <button
              type="button"
              onClick={() => {
                setPhotoFile(null);
                setPhotoPreviewUrl(null);
              }}
              disabled={isPending}
              className="text-sm font-medium text-red-600 hover:text-red-700 disabled:opacity-60"
            >
              Quitar imagen
            </button>
          )}
        </div>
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
