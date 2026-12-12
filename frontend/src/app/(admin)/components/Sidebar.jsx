import SidebarButton from "./SidebarButton";
import SidebarItem from "./SidebarItem";
import Image from "next/image";

export default function Sidebar({ isAdmin }) {
  return (
    <aside className="border-b border-slate-200 bg-white px-3 py-3 shadow-[0_8px_30px_rgba(15,23,42,0.04)] md:flex md:sticky md:top-0 md:h-svh md:w-72 md:flex-col md:border-b-0 md:border-r md:px-5 md:py-6">
      <div className="flex items-center justify-between md:block">
        <div className="relative h-10 w-44 md:mx-2 md:h-14 md:w-52">
          <Image
            src="/img/logos/ContactYor-logo.png"
            alt="ContactYor"
            fill
            className="object-contain"
            priority
          />
        </div>
        <span className="h-2.5 w-10 rounded-full bg-secondary md:hidden" aria-hidden="true" />
      </div>

      <nav className="mt-3 md:mt-8" aria-label="Navegación principal">
        <p className="mb-3 hidden px-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-400 md:block">
          Menú
        </p>
        <ul className="flex gap-2 md:flex-col">
          <SidebarItem href="/contacts" icon="contacts">
            Contactos
          </SidebarItem>
          <SidebarItem href="/trash" icon="trash">
            Papelera
          </SidebarItem>
          {isAdmin && (
            <SidebarItem href="/users" icon="users">
              Usuarios
            </SidebarItem>
          )}
        </ul>
      </nav>
      <div className="mt-3 border-t border-slate-100 pt-3 md:mt-auto md:border-t md:pt-4">
        <SidebarButton />
      </div>
    </aside>
  );
}