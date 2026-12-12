export default function AdminPageHeader({ title }) {
  return (
    <header className="-mx-4 -mt-4 mb-8 border-b border-slate-200 bg-white px-4 py-5 sm:-mx-6 sm:-mt-6 sm:px-6 sm:py-6 lg:-mx-8 lg:-mt-8 lg:px-8">
      <h1 className="text-xl font-semibold tracking-tight text-primary sm:text-2xl">
        {title}
      </h1>
    </header>
  );
}
