"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import Pagination from "@/components/Pagination";
import { useContacts } from "@/hooks/QueryContacts";
import { FiTrash2 } from "react-icons/fi";
import ContactDialog from "./ContactDialog";
import ContactsTable from "./ContactsTable";

export default function ContactsList() {
  const [page, setPage] = useState(1);
  const [activeDialog, setActiveDialog] = useState(null);
  const { data, error, isError, isPending } = useContacts({ page });
  const closeDialog = useCallback(() => setActiveDialog(null), []);
  const openDialog = useCallback(
    (mode, contact = null) => setActiveDialog({ mode, contact }),
    [],
  );
  const handleDeactivated = useCallback(() => {
    if (data && page > 1 && data.data.length === 1) {
      setPage((currentPage) => Math.max(1, currentPage - 1));
    }
  }, [data, page]);

  return (
    <section className="space-y-5">
      <div className="flex justify-end gap-3">
        <Link
          href="/contacts/trash"
          aria-label="Open contact trash"
          title="Papelera"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <FiTrash2 aria-hidden="true" />
          Papelera
        </Link>
        <button
          type="button"
          onClick={() => openDialog("create")}
          className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Add contact
        </button>
      </div>
      {isPending ? (
        <p className="rounded-lg border border-slate-200 bg-white px-4 py-10 text-center text-sm text-slate-600">
          Loading contacts...
        </p>
      ) : isError ? (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-700"
        >
          Failed to load contacts: {error.message}
        </p>
      ) : (
        <>
          {data.data.length > 0 ? (
            <ContactsTable
              contacts={data.data}
              currentPage={data.meta.current_page}
              perPage={data.meta.per_page}
              onView={(contact) => openDialog("details", contact)}
              onEdit={(contact) => openDialog("edit", contact)}
              onDelete={(contact) => openDialog("delete", contact)}
            />
          ) : (
            <p className="rounded-lg border border-slate-200 bg-white px-4 py-10 text-center text-sm text-slate-600">
              No contacts found.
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
      {activeDialog && (
        <ContactDialog
          key={`${activeDialog.mode}-${activeDialog.contact?.id ?? "new"}`}
          mode={activeDialog.mode}
          contact={activeDialog.contact}
          onClose={closeDialog}
          onDeactivated={handleDeactivated}
        />
      )}
    </section>
  );
}
