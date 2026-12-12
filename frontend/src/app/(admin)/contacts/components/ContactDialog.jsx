"use client";

import Modal from "@/components/Modal";
import {
  useCreateContact,
  useDeactivateContact,
  useDeleteContactPermanently,
  useUpdateContact,
  useContactTypes,
} from "@/hooks/QueryContacts";
import ContactForm from "./ContactForm";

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

  if (error instanceof Error) {
    return "Ocurrió un error al procesar el contacto.";
  }

  return "Ocurrió un error inesperado.";
}

function ContactDetails({ contact }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      <div>
        <dt className="text-xs font-semibold uppercase text-slate-500">DNI</dt>
        <dd className="mt-1 text-sm text-slate-900">{contact.dni}</dd>
      </div>
      <div>
        <dt className="text-xs font-semibold uppercase text-slate-500">
          Estado
        </dt>
        <dd className="mt-1 text-sm text-slate-900">
          {contact.is_active ? "Activo" : "Inactivo"}
        </dd>
      </div>
      <div>
        <dt className="text-xs font-semibold uppercase text-slate-500">Nombre</dt>
        <dd className="mt-1 text-sm text-slate-900">
          {contact.first_name} {contact.last_name}
        </dd>
      </div>
      <div>
        <dt className="text-xs font-semibold uppercase text-slate-500">
          Ruta de la foto
        </dt>
        <dd className="mt-1 break-all text-sm text-slate-900">
          {contact.photo_path || "-"}
        </dd>
      </div>
      <div>
        <dt className="text-xs font-semibold uppercase text-slate-500">
          Teléfonos
        </dt>
        <dd className="mt-1 text-sm text-slate-900">
          {contact.phones.length > 0
            ? contact.phones.map(({ phone, label }) => (
                <div key={phone}>
                  {phone}
                  {label ? ` (${label})` : ""}
                </div>
              ))
            : "-"}
        </dd>
      </div>
      <div>
        <dt className="text-xs font-semibold uppercase text-slate-500">
          Correos electrónicos
        </dt>
        <dd className="mt-1 break-all text-sm text-slate-900">
          {contact.emails.length > 0
            ? contact.emails.map(({ email, label }) => (
                <div key={email}>
                  {email}
                  {label ? ` (${label})` : ""}
                </div>
              ))
            : "-"}
        </dd>
      </div>
      <div className="sm:col-span-2">
        <dt className="text-xs font-semibold uppercase text-slate-500">
          Tipos
        </dt>
        <dd className="mt-1 text-sm text-slate-900">
          {contact.types.map(({ name }) => name).join(", ") || "-"}
        </dd>
      </div>
    </dl>
  );
}

const buttonClassName =
  "rounded-lg px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-60";

export default function ContactDialog({
  mode,
  contact,
  onClose,
  onDeactivated,
  onPermanentlyDeleted,
}) {
  const isFormMode = mode === "create" || mode === "edit";
  const createMutation = useCreateContact();
  const updateMutation = useUpdateContact();
  const deactivateMutation = useDeactivateContact();
  const permanentDeleteMutation = useDeleteContactPermanently();
  const typesQuery = useContactTypes({ enabled: isFormMode });
  const activeMutation =
    mode === "create"
      ? createMutation
      : mode === "edit"
        ? updateMutation
        : mode === "permanent-delete"
          ? permanentDeleteMutation
          : deactivateMutation;
  const isPending = activeMutation.isPending;

  const titles = {
    create: "Agregar contacto",
    edit: "Editar contacto",
    details: "Detalles del contacto",
    delete: "Eliminar contacto",
    "permanent-delete": "Eliminar contacto definitivamente",
  };

  function saveContact(contactData) {
    if (mode === "create") {
      createMutation.reset();
      createMutation.mutate(contactData, { onSuccess: onClose });
      return;
    }

    updateMutation.reset();
    updateMutation.mutate(
      { contactId: contact.id, contactData },
      { onSuccess: onClose },
    );
  }

  function deactivateContact() {
    deactivateMutation.mutate(contact.id, {
      onSuccess: () => {
        onClose();
        onDeactivated();
      },
    });
  }

  function permanentlyDeleteContact() {
    permanentDeleteMutation.mutate(contact.id, {
      onSuccess: () => {
        onClose();
        onPermanentlyDeleted();
      },
    });
  }

  const footer = (
    <>
      <button
        type="button"
        onClick={onClose}
        className={`${buttonClassName} border border-slate-300 text-slate-700 hover:bg-slate-50`}
      >
        {isFormMode ? "Cancelar" : "Cerrar"}
      </button>
      {isFormMode &&
        !typesQuery.isPending &&
        !typesQuery.isError &&
        typesQuery.data.data.length > 0 && (
          <button
            type="submit"
            form="contact-form"
            disabled={isPending}
            className={`${buttonClassName} bg-primary text-white hover:bg-primary/90`}
          >
            {isPending ? "Guardando..." : mode === "create" ? "Crear" : "Guardar"}
          </button>
        )}
      {mode === "delete" && (
        <button
          type="button"
          onClick={deactivateContact}
          disabled={isPending}
          className={`${buttonClassName} bg-red-600 text-white hover:bg-red-700`}
        >
          {isPending ? "Desactivando..." : "Desactivar contacto"}
        </button>
      )}
      {mode === "permanent-delete" && (
        <button
          type="button"
          onClick={permanentlyDeleteContact}
          disabled={isPending}
          className={`${buttonClassName} bg-red-600 text-white hover:bg-red-700`}
        >
          {isPending ? "Eliminando..." : "Eliminar definitivamente"}
        </button>
      )}
    </>
  );

  return (
    <Modal
      isOpen
      onClose={onClose}
      title={titles[mode]}
      footer={footer}
      size={isFormMode ? "lg" : "md"}
    >
      {isFormMode && typesQuery.isPending && (
        <p className="text-sm text-slate-600">Cargando tipos de contacto...</p>
      )}
      {isFormMode && typesQuery.isError && (
        <p role="alert" className="text-sm text-red-700">
          No se pudieron cargar los tipos de contacto: {getErrorMessage(typesQuery.error)}
        </p>
      )}
      {isFormMode &&
        !typesQuery.isPending &&
        !typesQuery.isError &&
        typesQuery.data.data.length === 0 && (
          <p role="alert" className="text-sm text-red-700">
            No hay tipos de contacto disponibles. Configura los tipos antes de
            guardar un contacto.
          </p>
        )}
      {isFormMode &&
        !typesQuery.isPending &&
        !typesQuery.isError &&
        typesQuery.data.data.length > 0 && (
          <ContactForm
            contact={contact}
            types={typesQuery.data.data}
            isPending={isPending}
            onSubmit={saveContact}
          />
        )}
      {mode === "details" && <ContactDetails contact={contact} />}
      {mode === "delete" && (
        <div className="space-y-2 text-sm text-slate-700">
          <p>
            ¿Desactivar a {contact.first_name} {contact.last_name}?
          </p>
          <p className="text-slate-500">
            El contacto se ocultará de la lista activa, pero sus datos no se
            eliminarán definitivamente.
          </p>
        </div>
      )}
      {mode === "permanent-delete" && (
        <div className="space-y-2 text-sm text-slate-700">
          <p>
            ¿Eliminar definitivamente a {contact.first_name} {contact.last_name}?
          </p>
          <p className="text-red-700">
            Esta acción no se puede deshacer. Se eliminarán permanentemente el
            contacto, sus teléfonos, correos y tipos asociados.
          </p>
        </div>
      )}
      {activeMutation.error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {getErrorMessage(activeMutation.error)}
        </p>
      )}
    </Modal>
  );
}
