import Card from "@/components/Card";

export default function ContactCard({ contact, actions = [] }) {
  const fullName = `${contact.first_name} ${contact.last_name}`;

  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <h2 className="min-w-0 text-base font-semibold text-slate-900">
          {fullName}
        </h2>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
            contact.is_active
              ? "bg-emerald-50 text-emerald-700"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {contact.is_active ? "Activo" : "Inactivo"}
        </span>
      </div>
      <dl className="mt-3 space-y-2 text-sm">
        <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-2">
          <dt className="text-slate-500">DNI</dt>
          <dd className="break-words text-slate-800">{contact.dni}</dd>
        </div>
        <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-2">
          <dt className="text-slate-500">Teléfonos</dt>
          <dd className="break-words text-slate-800">
            {contact.phones.map(({ phone }) => phone).join(", ") || "—"}
          </dd>
        </div>
        <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-2">
          <dt className="text-slate-500">Correos</dt>
          <dd className="break-all text-slate-800">
            {contact.emails.map(({ email }) => email).join(", ") || "—"}
          </dd>
        </div>
        <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-2">
          <dt className="text-slate-500">Tipos</dt>
          <dd className="break-words text-slate-800">
            {contact.types.map(({ name }) => name).join(", ") || "—"}
          </dd>
        </div>
      </dl>
      {actions.length > 0 && (
        <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
          {actions.map((action) => (
            <button
              key={action.key}
              type="button"
              aria-label={action.ariaLabel ?? `${action.label} ${fullName}`}
              onClick={() => action.onClick(contact)}
              disabled={action.disabled}
              className={`inline-flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-lg border text-center transition focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-40 ${
                action.variant === "danger"
                  ? "border-red-200 text-red-600 hover:bg-red-50 focus-visible:ring-red-500"
                  : "border-slate-200 text-slate-700 hover:bg-slate-50 focus-visible:ring-primary"
              }`}
            >
              {action.icon}
              <span className="text-xs">
                {action.mobileLabel ?? action.label}
              </span>
            </button>
          ))}
        </div>
      )}
    </Card>
  );
}
