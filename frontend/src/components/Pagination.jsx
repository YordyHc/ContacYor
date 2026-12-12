"use client";

export default function Pagination({ currentPage, lastPage, onPageChange }) {
  const pages = [
    ...new Set(
      [1, currentPage - 1, currentPage, currentPage + 1, lastPage].filter(
        (page) => page >= 1 && page <= lastPage,
      ),
    ),
  ];

  return (
    <nav
      aria-label="Paginación"
      className="mt-6 flex flex-wrap items-center justify-between gap-3"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50"
      >
        Anterior
      </button>
      <div className="flex items-center gap-1">
        {pages.map((page, index) => (
          <span key={page} className="flex items-center gap-1">
            {index > 0 && page - pages[index - 1] > 1 && (
              <span className="px-1 text-sm text-slate-400" aria-hidden="true">
                ...
              </span>
            )}
            <button
              type="button"
              onClick={() => onPageChange(page)}
              aria-current={page === currentPage ? "page" : undefined}
              disabled={page === currentPage}
              className={`min-w-9 rounded-md px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-default ${
                page === currentPage
                  ? "bg-primary text-white"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {page}
            </button>
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= lastPage}
        className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50"
      >
        Siguiente
      </button>
    </nav>
  );
}