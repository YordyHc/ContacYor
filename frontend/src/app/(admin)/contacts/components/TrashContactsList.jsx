"use client";

import { useCallback, useState } from "react";
import Pagination from "@/components/Pagination";
import { useActivateContact, useContacts } from "@/hooks/QueryContacts";
import { FiRotateCcw, FiTrash2 } from "react-icons/fi";
import ContactDialog from "./ContactDialog";
import ContactsTable from "./ContactsTable";

function getErrorMessage(error) {
  const responseData = error?.response?.data;

  if (typeof responseData?.message === "string") {
    return responseData.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred.";
}

export default function TrashContactsList() {
  const [page, setPage] = useState(1);
  const [contactToDelete, setContactToDelete] = useState(null);
  const { data, error, isError, isPending } = useContacts({
    page,
    is_active: 0,
  });
  const activateMutation = useActivateContact();
  const handleRemoved = useCallback(() => {
    if (data && page > 1 && data.data.length === 1) {
      setPage((currentPage) => Math.max(1, currentPage - 1));
    }
  }, [data, page]);

  const actions = [
    {
      key: "activate",
      label: "Activate contact",
      icon: <FiRotateCcw aria-hidden="true" />,
      onClick: (contact) => {
        activateMutation.reset();
        activateMutation.mutate(contact.id, {
          onSuccess: handleRemoved,
        });
      },
      disabled: activateMutation.isPending,
    },
    {
      key: "permanent-delete",
      label: "Delete permanently",
      icon: <FiTrash2 aria-hidden="true" />,
      onClick: (contact) => setContactToDelete(contact),
      variant: "danger",
    },
  ];

  return (
    <section className="space-y-5">
      {activateMutation.error && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          Failed to activate contact: {getErrorMessage(activateMutation.error)}
        </p>
      )}
      {isPending ? (
        <p className="rounded-lg border border-slate-200 bg-white px-4 py-10 text-center text-sm text-slate-600">
          Loading inactive contacts...
        </p>
      ) : isError ? (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-700"
        >
          Failed to load the trash: {error.message}
        </p>
      ) : (
        <>
          {data.data.length > 0 ? (
            <ContactsTable
              contacts={data.data}
              currentPage={data.meta.current_page}
              perPage={data.meta.per_page}
              actions={actions}
            />
          ) : (
            <p className="rounded-lg border border-slate-200 bg-white px-4 py-10 text-center text-sm text-slate-600">
              The trash is empty.
            </p>
          )}
          {data.meta.last_page > 1 && (
            <Pagination
              currentPage={data.meta.current_page}
              lastPage={data.meta.last_page}
              onPageChange={setPage}
            />
          )}
        </>
      )}
      {contactToDelete && (
        <ContactDialog
          key={`permanent-delete-${contactToDelete.id}`}
          mode="permanent-delete"
          contact={contactToDelete}
          onClose={() => setContactToDelete(null)}
          onPermanentlyDeleted={handleRemoved}
        />
      )}
    </section>
  );
}
