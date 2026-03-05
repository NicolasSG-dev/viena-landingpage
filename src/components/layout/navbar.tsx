"use client";

import { useTheme } from "next-themes";

const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Productos", href: "#productos" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Reseñas", href: "#resenas" },
  { label: "Contacto", href: "#contacto" },
];

export function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="bg-gray-800 w-full p-5 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center space-x-3">
        <span>PAN TOLIMA</span>
      </div>

      {/* Nav Links */}
      <ul className="flex items-center space-x-6 mr-20">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="text-black hover:text-gray-200">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}