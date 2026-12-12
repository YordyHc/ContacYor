import Table from "@/components/Table";
import { FiEdit2, FiEye, FiTrash2 } from "react-icons/fi";

const columns = [
  { key: "dni", label: "DNI" },
  {
    key: "name",
    label: "Name",
    render: (contact) => `${contact.first_name} ${contact.last_name}`,
  },
  {
    key: "phones",
    label: "Phones",
    render: (contact) => contact.phones.map(({ phone }) => phone).join(", "),
  },
  {
    key: "emails",
    label: "Emails",
    render: (contact) => contact.emails.map(({ email }) => email).join(", "),
  },
  {
    key: "types",
    label: "Types",
    render: (contact) => contact.types.map(({ name }) => name).join(", "),
  },
  {
    key: "status",
    label: "Status",
    render: (contact) => (
      <span
        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
          contact.is_active
            ? "bg-emerald-50 text-emerald-700"
            : "bg-slate-100 text-slate-600"
        }`}
      >
        {contact.is_active ? "Active" : "Inactive"}
      </span>
    ),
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
      label: "View details",
      icon: <FiEye aria-hidden="true" />,
      onClick: onView,
    },
    {
      key: "edit",
      label: "Edit contact",
      icon: <FiEdit2 aria-hidden="true" />,
      onClick: onEdit,
    },
    {
      key: "delete",
      label: "Delete contact",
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
