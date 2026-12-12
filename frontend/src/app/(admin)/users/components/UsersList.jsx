"use client";

import { useState } from "react";
import Buscador from "@/components/Buscador";
import Card from "@/components/Card";
import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import useDebouncedValue from "@/hooks/useDebouncedValue";
import { useUsers } from "@/hooks/QueryUsers";
import { FiUserPlus } from "react-icons/fi";
import UserDialog from "./UserDialog";

const columns = [
  { key: "name", label: "Nombre" },
  { key: "email", label: "Correo electrónico" },
  {
    key: "role",
    label: "Rol",
    render: (user) => user.role ?? "Sin rol",
  },
];

function getErrorMessage(error) {
  const responseMessage = error?.response?.data?.message;

  if (typeof responseMessage === "string") {
    return responseMessage;
  }

  if (error?.request) {
    return "No se pudo conectar con el servidor.";
  }

  return "Ocurrió un error al cargar los usuarios.";
}

export default function UsersList() {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput.trim());
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const { data, error, isError, isPending } = useUsers({
    page,
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
  });
  const handleSearchChange = (event) => {
    setSearchInput(event.target.value);
    setPage(1);
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Buscador
          value={searchInput}
          onChange={handleSearchChange}
          placeholder="Buscar usuarios por nombre o correo"
          label="Buscar usuarios"
          maxLength={150}
          className="sm:max-w-sm"
        />
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setIsCreateDialogOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <FiUserPlus aria-hidden="true" />
            Crear usuario
          </button>
        </div>
      </div>
      {isPending ? (
        <p className="rounded-lg border border-slate-200 bg-white px-4 py-10 text-center text-sm text-slate-600">
          Cargando usuarios...
        </p>
      ) : isError ? (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-700"
        >
          {getErrorMessage(error)}
        </p>
      ) : data.data.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-1">
            {data.data.map((user) => (
              <Card key={user.id}>
                <h2 className="text-base font-semibold text-slate-900">
                  {user.name}
                </h2>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-2">
                    <dt className="text-slate-500">Correo</dt>
                    <dd className="break-all text-slate-800">{user.email}</dd>
                  </div>
                  <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-2">
                    <dt className="text-slate-500">Rol</dt>
                    <dd className="break-words text-slate-800">
                      {user.role ?? "Sin rol"}
                    </dd>
                  </div>
                </dl>
              </Card>
            ))}
          </div>
          <div className="hidden lg:block">
            <Table
              data={data.data}
              columns={columns}
              currentPage={data.meta.current_page}
              perPage={data.meta.per_page}
            />
          </div>
          {data.meta.last_page > 1 && (
            <Pagination
              currentPage={data.meta.current_page}
              lastPage={data.meta.last_page}
              onPageChange={setPage}
            />
          )}
        </>
      ) : (
        <p className="rounded-lg border border-slate-200 bg-white px-4 py-10 text-center text-sm text-slate-600">
          {debouncedSearch
            ? "No se encontraron usuarios que coincidan con la búsqueda."
            : "No hay usuarios registrados."}
        </p>
      )}
      {isCreateDialogOpen && (
        <UserDialog
          onClose={() => setIsCreateDialogOpen(false)}
          onCreated={() => setPage(1)}
        />
      )}
    </section>
  );
}
