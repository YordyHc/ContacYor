"use client";

import { useState } from "react";
import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import { useUsers } from "@/hooks/QueryUsers";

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
  const { data, error, isError, isPending } = useUsers({ page });

  if (isPending) {
    return (
      <p className="rounded-lg border border-slate-200 bg-white px-4 py-10 text-center text-sm text-slate-600">
        Cargando usuarios...
      </p>
    );
  }

  if (isError) {
    return (
      <p
        role="alert"
        className="rounded-lg border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-700"
      >
        {getErrorMessage(error)}
      </p>
    );
  }

  return (
    <section className="space-y-5">
      {data.data.length > 0 ? (
        <Table
          data={data.data}
          columns={columns}
          currentPage={data.meta.current_page}
          perPage={data.meta.per_page}
        />
      ) : (
        <p className="rounded-lg border border-slate-200 bg-white px-4 py-10 text-center text-sm text-slate-600">
          No hay usuarios registrados.
        </p>
      )}
      {data.meta.last_page > 1 && (
        <Pagination
          currentPage={data.meta.current_page}
          lastPage={data.meta.last_page}
          onPageChange={setPage}
        />
      )}
    </section>
  );
}
