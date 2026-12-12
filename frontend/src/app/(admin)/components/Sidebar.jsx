"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import Image from "next/image";
import { useState } from "react";
import SidebarButton from "./SidebarButton";
import SidebarItem from "./SidebarItem";

function SidebarNavigation({ isAdmin, onNavigate }) {
  return (
    <nav className="mt-4 md:mt-8" aria-label="Navegación principal">
      <p className="mb-3 hidden px-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-400 md:block">
        Menú
      </p>
      <ul className="flex flex-col gap-2">
        <SidebarItem href="/contacts" icon="contacts" onNavigate={onNavigate}>
          Contactos
        </SidebarItem>
        <SidebarItem href="/trash" icon="trash" onNavigate={onNavigate}>
          Papelera
        </SidebarItem>
        {isAdmin && (
          <SidebarItem href="/users" icon="users" onNavigate={onNavigate}>
            Usuarios
          </SidebarItem>
        )}
      </ul>
    </nav>
  );
}

function SidebarLogo() {
  return (
    <div className="relative h-10 w-44 md:mx-2 md:h-14 md:w-52">
      <Image
        src="/img/logos/ContactYor-logo.png"
        alt="ContactYor"
        fill
        className="object-contain"
        priority
      />
    </div>
  );
}

export default function Sidebar({ isAdmin }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white px-3 py-3 shadow-[0_8px_30px_rgba(15,23,42,0.04)] md:hidden">
        <div className="flex items-center justify-between">
          <SidebarLogo />
          <button
            type="button"
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-admin-sidebar-menu"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            className="grid h-11 w-11 place-items-center rounded-xl text-primary transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {isMenuOpen ? (
              <FiX aria-hidden="true" className="h-6 w-6" />
            ) : (
              <FiMenu aria-hidden="true" className="h-6 w-6" />
            )}
          </button>
        </div>
        <div id="mobile-admin-sidebar-menu">
          <AnimatePresence initial={false}>
            {isMenuOpen && (
              <motion.div
                key="mobile-admin-sidebar-menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{
                  height: { duration: 0.25, ease: "easeInOut" },
                  opacity: { duration: 0.2, ease: "easeOut" },
                }}
                className="overflow-hidden"
              >
                <SidebarNavigation
                  isAdmin={isAdmin}
                  onNavigate={() => setIsMenuOpen(false)}
                />
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <SidebarButton />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <aside className="sticky top-0 z-30 hidden border-r border-slate-200 bg-white px-5 py-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] md:flex md:h-svh md:w-72 md:flex-col">
        <SidebarLogo />
        <div className="flex min-h-0 flex-1 flex-col">
          <SidebarNavigation isAdmin={isAdmin} />
          <div className="mt-auto border-t border-slate-100 pt-4">
            <SidebarButton />
          </div>
        </div>
      </aside>
    </>
  );
}
