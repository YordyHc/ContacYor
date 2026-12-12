import Table from "@/components/Table";
import { FiEdit2, FiEye, FiTrash2 } from "react-icons/fi";

const columns = [
  { key: "dni", label: "DNI" },
  {
    key: "name",
    label: "Nombre",
    render: (contact) => `${contact.first_name} ${contact.last_name}`,
  },
  {
    key: "phones",
    label: "Teléfonos",
    render: (contact) => contact.phones.map(({ phone }) => phone).join(", "),
  },
  {
    key: "emails",
    label: "Correos",
    render: (contact) => contact.emails.map(({ email }) => email).join(", "),
  },
  {
    key: "types",
    label: "Tipos",
    render: (contact) => contact.types.map(({ name }) => name).join(", "),
  },
];

export default function ContactsTable({
  contacts,
  currentPage,
  perPage,
  actions,
  onView,
  onEdit,
  onDelete,
}) {
  const defaultActions = [
    {
      key: "details",
      label: "Ver detalles",
      icon: <FiEye aria-hidden="true" />,
      onClick: onView,
    },
    {
      key: "edit",
      label: "Editar contacto",
      icon: <FiEdit2 aria-hidden="true" />,
      onClick: onEdit,
    },
    {
      key: "delete",
      label: "Eliminar contacto",
      icon: <FiTrash2 aria-hidden="true" />,
      onClick: onDelete,
      variant: "danger",
    },
  ];

  return (
    <Table
      data={contacts}
      columns={columns}
      actions={actions ?? defaultActions}
      currentPage={currentPage}
      perPage={perPage}
    />
  );
}
