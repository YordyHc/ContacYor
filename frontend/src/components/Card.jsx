export default function Card({ children, className = "" }) {
  return (
    <article
      className={`w-full rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:hidden ${className}`}
    >
      {children}
    </article>
  );
}
