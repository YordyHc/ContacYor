"use client";

import { FiSearch } from "react-icons/fi";
import { SearchInput } from "./Inputs";

export default function Buscador({
  className = "",
  inputClassName = "",
  placeholder = "Buscar...",
  label = "Buscar",
  ...inputProps
}) {
  return (
    <div className={`relative w-full ${className}`}>
      <FiSearch
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
      />
      <SearchInput
        {...inputProps}
        aria-label={label}
        placeholder={placeholder}
        className={`h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 ${inputClassName}`}
      />
    </div>
  );
}
