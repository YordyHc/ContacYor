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

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred.";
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
          Status
        </dt>
        <dd className="mt-1 text-sm text-slate-900">
          {contact.is_active ? "Active" : "Inactive"}
        </dd>
      </div>
      <div>
        <dt className="text-xs font-semibold uppercase text-slate-500">Name</dt>
        <dd className="mt-1 text-sm text-slate-900">
          {contact.first_name} {contact.last_name}
        </dd>
      </div>
      <div>
        <dt className="text-xs font-semibold uppercase text-slate-500">
          Photo path
        </dt>
        <dd className="mt-1 break-all text-sm text-slate-900">
          {contact.photo_path || "-"}
        </dd>
      </div>
      <div>
        <dt className="text-xs font-semibold uppercase text-slate-500">
          Phones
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
          Emails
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
          Types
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
    create: "Add contact",
    edit: "Edit contact",
    details: "Contact details",
    delete: "Delete contact",
    "permanent-delete": "Permanently delete contact",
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
        {isFormMode ? "Cancel" : "Close"}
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
            {isPending ? "Saving..." : mode === "create" ? "Create" : "Save"}
          </button>
        )}
      {mode === "delete" && (
        <button
          type="button"
          onClick={deactivateContact}
          disabled={isPending}
          className={`${buttonClassName} bg-red-600 text-white hover:bg-red-700`}
        >
          {isPending ? "Deleting..." : "Deactivate contact"}
        </button>
      )}
      {mode === "permanent-delete" && (
        <button
          type="button"
          onClick={permanentlyDeleteContact}
          disabled={isPending}
          className={`${buttonClassName} bg-red-600 text-white hover:bg-red-700`}
        >
          {isPending ? "Deleting..." : "Delete permanently"}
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
        <p className="text-sm text-slate-600">Loading contact types...</p>
      )}
      {isFormMode && typesQuery.isError && (
        <p role="alert" className="text-sm text-red-700">
          Failed to load contact types: {getErrorMessage(typesQuery.error)}
        </p>
      )}
      {isFormMode &&
        !typesQuery.isPending &&
        !typesQuery.isError &&
        typesQuery.data.data.length === 0 && (
          <p role="alert" className="text-sm text-red-700">
            No contact types are available. Add contact types before saving a
            contact.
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
            Deactivate {contact.first_name} {contact.last_name}?
          </p>
          <p className="text-slate-500">
            The contact will be hidden from the active list, but its data will
            not be permanently deleted.
          </p>
        </div>
      )}
      {mode === "permanent-delete" && (
        <div className="space-y-2 text-sm text-slate-700">
          <p>
            Permanently delete {contact.first_name} {contact.last_name}?
          </p>
          <p className="text-red-700">
            This cannot be undone. The contact, its phones, emails and type
            assignments will be permanently deleted.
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
