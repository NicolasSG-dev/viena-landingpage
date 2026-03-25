"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Productos", href: "#productos" },
  { label: "Contacto", href: "#contacto" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <>
      {/* ── Overlay blur — pantalla completa, solo mobile ─────────────────
          Está FUERA del <nav> para que cubra todo el viewport sin recortes  */}
      <div
        onClick={close}
        className={`
          md:hidden fixed inset-0 z-40
          bg-black/50 backdrop-blur-sm
          transition-opacity duration-300
          ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
        aria-hidden="true"
      />

      {/* ── Navbar ────────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 w-full h-16 px-4 bg-black/40 backdrop-blur-sm z-50">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <Image
            src="/assets/logo.webp"
            alt="Pan Tolima"
            width={38}
            height={38}
            className="rounded-full my-1 md:ml-3"
          />

          {/* Links — solo desktop */}
          <ul className="hidden md:flex items-center space-x-6 mr-5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-gray-300 hover:text-white transition-colors duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Hamburguesa — solo mobile */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white p-2 z-50 relative"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Menú desplegable — solo mobile, sin blur propio */}
        <ul
          className={`
            md:hidden flex flex-col gap-4 pt-4 mt-4
            border-t border-amber-500
            transition-all duration-300 ease-in-out overflow-hidden
            ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 border-none"}
          `}
        >
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={close}
                className="block text-white hover:text-amber-400 transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
