"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { tieneRol } from "@/features/auth/api";
import { useUsuarioActual } from "@/features/auth/hooks";
import type { Rol } from "@/lib/api/types";

const enlaces: { href: string; label: string; roles?: Rol[] }[] = [
  { href: "/panel", label: "Inicio" },
  { href: "/panel/contratos", label: "Contratos" },
  { href: "/panel/clientes", label: "Clientes" },
  { href: "/panel/caja", label: "Caja", roles: ["Cajero"] },
  { href: "/panel/ventas", label: "Ventas" },
];

export function PanelNav() {
  const pathname = usePathname();
  const { data: usuario } = useUsuarioActual();

  return (
    <nav className="flex gap-1 lg:flex-col">
      {enlaces
        .filter((e) => !e.roles || tieneRol(usuario, ...e.roles))
        .map((enlace) => {
          const activo = enlace.href === "/panel" ? pathname === "/panel" : pathname.startsWith(enlace.href);
          return (
            <Link
              key={enlace.href}
              href={enlace.href}
              className={`rounded-md px-3 py-2 text-sm font-medium ${
                activo ? "bg-stone-800 text-oro-200" : "text-stone-300 hover:bg-stone-800 hover:text-white"
              }`}
            >
              {enlace.label}
            </Link>
          );
        })}
    </nav>
  );
}
