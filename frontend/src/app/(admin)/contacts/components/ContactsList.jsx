"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import Buscador from "@/components/Buscador";
import Pagination from "@/components/Pagination";
import useDebouncedValue from "@/hooks/useDebouncedValue";
import { useContacts } from "@/hooks/QueryContacts";
import { FiEdit2, FiEye, FiTrash2 } from "react-icons/fi";
import ContactCard from "./ContactCard";
import ContactDialog from "./ContactDialog";
import ContactsTable from "./ContactsTable";

function getErrorMessage(error) {
  const responseMessage = error?.response?.data?.message;

  if (typeof responseMessage === "string") {
    return responseMessage;
  }

  if (error?.request) {
    return "No se pudo conectar con el servidor.";
  }

  return "Ocurrió un error al cargar los contactos.";
}

export default function ContactsList() {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput.trim());
  const [activeDialog, setActiveDialog] = useState(null);
  const [photoUploadMessage, setPhotoUploadMessage] = useState("");
  const { data, error, isError, isPending } = useContacts({
    page,
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
  });
  const closeDialog = useCallback(() => setActiveDialog(null), []);
  const openDialog = useCallback((mode, contact = null) => {
    setPhotoUploadMessage("");
    setActiveDialog({ mode, contact });
  }, []);
  const handleSearchChange = useCallback((event) => {
    setSearchInput(event.target.value);
    setPage(1);
  }, []);
  const handleDeactivated = useCallback(() => {
    if (data && page > 1 && data.data.length === 1) {
      setPage((currentPage) => Math.max(1, currentPage - 1));
    }
  }, [data, page]);

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Buscador
          value={searchInput}
          onChange={handleSearchChange}
          placeholder="Buscar por nombre, apellido o DNI"
          label="Buscar contactos"
          maxLength={150}
          className="sm:max-w-sm"
        />
        <div className="flex justify-end gap-3">
          <Link
            href="/trash"
            aria-label="Abrir la papelera de contactos"
            title="Papelera"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <FiTrash2 aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => openDialog("create")}
            className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Agregar contacto
          </button>
        </div>
      </div>
      {photoUploadMessage && (
        <p
          role="alert"
          className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
        >
          {photoUploadMessage}
        </p>
      )}
      {isPending ? (
        <p className="rounded-lg border border-slate-200 bg-white px-4 py-10 text-center text-sm text-slate-600">
          Cargando contactos...
        </p>
      ) : isError ? (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-700"
        >
          {getErrorMessage(error)}
        </p>
      ) : (
        <>
          {data.data.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-1">
                {data.data.map((contact) => (
                  <ContactCard
                    key={contact.id}
                    contact={contact}
                    actions={[
                      {
                        key: "details",
                        label: "Detalles",
                        ariaLabel: `Ver detalles de ${contact.first_name} ${contact.last_name}`,
                        icon: <FiEye aria-hidden="true" />,
                        onClick: (selectedContact) =>
                          openDialog("details", selectedContact),
                      },
                      {
                        key: "edit",
                        label: "Editar",
                        ariaLabel: `Editar ${contact.first_name} ${contact.last_name}`,
                        icon: <FiEdit2 aria-hidden="true" />,
                        onClick: (selectedContact) =>
                          openDialog("edit", selectedContact),
                      },
                      {
                        key: "delete",
                        label: "Eliminar",
                        ariaLabel: `Eliminar ${contact.first_name} ${contact.last_name}`,
                        icon: <FiTrash2 aria-hidden="true" />,
                        onClick: (selectedContact) =>
                          openDialog("delete", selectedContact),
                        variant: "danger",
                      },
                    ]}
                  />
                ))}
              </div>
              <div className="hidden lg:block">
                <ContactsTable
                  contacts={data.data}
                  currentPage={data.meta.current_page}
                  perPage={data.meta.per_page}
                  onView={(contact) => openDialog("details", contact)}
                  onEdit={(contact) => openDialog("edit", contact)}
                  onDelete={(contact) => openDialog("delete", contact)}
                />
              </div>
            </>
          ) : (
            <p className="rounded-lg border border-slate-200 bg-white px-4 py-10 text-center text-sm text-slate-600">
              {debouncedSearch
                ? "No se encontraron contactos que coincidan con la búsqueda."
                : "No hay contactos registrados."}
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
          onPhotoUploadError={(error) =>
            setPhotoUploadMessage(
              `El contacto sí se creó, pero no se pudo guardar la foto: ${getErrorMessage(error)}`,
            )
          }
        />
      )}
    </section>
  );
}
