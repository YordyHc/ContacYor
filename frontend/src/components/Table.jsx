export default function Table({
  data = [],
  columns = [],
  actions = [],
  currentPage = 1,
  perPage = data.length,
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
          <tr>
            <th
              scope="col"
              className="whitespace-nowrap px-4 py-3 font-semibold"
            >
              #
            </th>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className="whitespace-nowrap px-4 py-3 font-semibold"
              >
                {column.label}
              </th>
            ))}
            {actions.length > 0 && (
              <th
                scope="col"
                className="whitespace-nowrap px-4 py-3 text-center font-semibold"
              >
                Acciones
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-slate-700">
          {data.map((row, rowIndex) => (
            <tr
              key={row.id ?? rowIndex}
              className="transition-colors hover:bg-slate-50"
            >
              <td className="px-4 py-3 font-medium text-slate-500">
                {(currentPage - 1) * perPage + rowIndex + 1}
              </td>
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-3">
                  {column.render
                    ? column.render(row, rowIndex)
                    : row[column.key]}
                </td>
              ))}
              {actions.length > 0 && (
                <td className="px-4 py-3">
                  <div className="flex items-center justify-center gap-1">
                    {actions.map((action) => (
                      <button
                        key={action.key}
                        type="button"
                        aria-label={action.label}
                        title={action.label}
                        onClick={
                          action.onClick
                            ? () => action.onClick(row, rowIndex)
                            : undefined
                        }
                        disabled={!action.onClick || action.disabled}
                        className={`rounded-md p-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-40 ${
                          action.variant === "danger"
                            ? "text-red-600 enabled:hover:bg-red-50"
                            : "text-slate-600 enabled:hover:bg-slate-100 enabled:hover:text-primary"
                        }`}
                      >
                        {action.icon ?? action.label}
                      </button>
                    ))}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}