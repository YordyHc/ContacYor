"use client";

import { useCallback, useState } from "react";
import Buscador from "@/components/Buscador";
import Pagination from "@/components/Pagination";
import useDebouncedValue from "@/hooks/useDebouncedValue";
import { useActivateContact, useContacts } from "@/hooks/QueryContacts";
import { FiRotateCcw, FiTrash2 } from "react-icons/fi";
import ContactCard from "../../contacts/components/ContactCard";
import ContactDialog from "../../contacts/components/ContactDialog";
import ContactsTable from "../../contacts/components/ContactsTable";

function getErrorMessage(error) {
  const responseData = error?.response?.data;

  if (typeof responseData?.message === "string") {
    return responseData.message;
  }

  if (error?.request) {
    return "No se pudo conectar con el servidor.";
  }

  if (error instanceof Error) {
    return "Ocurrió un error al cargar la papelera.";
  }

  return "Ocurrió un error inesperado.";
}

export default function TrashContactsList() {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput.trim());
  const [contactToDelete, setContactToDelete] = useState(null);
  const { data, error, isError, isPending } = useContacts({
    page,
    is_active: 0,
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
  });
  const activateMutation = useActivateContact();
  const handleRemoved = useCallback(() => {
    if (data && page > 1 && data.data.length === 1) {
      setPage((currentPage) => Math.max(1, currentPage - 1));
    }
  }, [data, page]);
  const handleActivate = (contact) => {
    activateMutation.reset();
    activateMutation.mutate(contact.id, {
      onSuccess: handleRemoved,
    });
  };
  const handlePermanentDelete = (contact) => setContactToDelete(contact);
  const handleSearchChange = (event) => {
    setSearchInput(event.target.value);
    setPage(1);
  };

  const actions = [
    {
      key: "activate",
      label: "Activar contacto",
      mobileLabel: "Activar",
      icon: <FiRotateCcw aria-hidden="true" />,
      onClick: handleActivate,
      disabled: activateMutation.isPending,
    },
    {
      key: "permanent-delete",
      label: "Eliminar definitivamente",
      mobileLabel: "Eliminar",
      icon: <FiTrash2 aria-hidden="true" />,
      onClick: handlePermanentDelete,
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
          No se pudo activar el contacto: {getErrorMessage(activateMutation.error)}
        </p>
      )}
      <Buscador
        value={searchInput}
        onChange={handleSearchChange}
        placeholder="Buscar por nombre, apellido o DNI"
        label="Buscar contactos inactivos"
        maxLength={150}
        className="sm:max-w-sm"
      />
      {isPending ? (
        <p className="rounded-lg border border-slate-200 bg-white px-4 py-10 text-center text-sm text-slate-600">
          Cargando contactos inactivos...
        </p>
      ) : isError ? (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-700"
        >
          No se pudo cargar la papelera: {getErrorMessage(error)}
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
                    actions={actions}
                  />
                ))}
              </div>
              <div className="hidden lg:block">
                <ContactsTable
                  contacts={data.data}
                  currentPage={data.meta.current_page}
                  perPage={data.meta.per_page}
                  actions={actions}
                />
              </div>
            </>
          ) : (
            <p className="rounded-lg border border-slate-200 bg-white px-4 py-10 text-center text-sm text-slate-600">
              {debouncedSearch
                ? "No se encontraron contactos que coincidan con la búsqueda."
                : "La papelera está vacía."}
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
