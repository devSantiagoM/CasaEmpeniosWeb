"use client";

import { useRouter } from "next/navigation";
import { useLogout, useUsuarioActual } from "../hooks";

export function UserMenu() {
  const router = useRouter();
  const { data: usuario } = useUsuarioActual();
  const logout = useLogout();

  if (!usuario) {
    return <span className="text-xs text-stone-400">…</span>;
  }

  return (
    <div className="space-y-2 text-sm">
      <div>
        <p className="font-medium text-stone-100">{usuario.nombreCompleto}</p>
        <p className="text-xs text-stone-400">{usuario.email}</p>
        <p className="mt-1 flex flex-wrap gap-1">
          {usuario.roles.map((rol) => (
            <span key={rol} className="rounded bg-stone-700 px-1.5 py-0.5 text-[11px] text-oro-200">
              {rol}
            </span>
          ))}
        </p>
      </div>
      <button
        type="button"
        className="text-xs text-stone-300 underline-offset-2 hover:underline"
        onClick={() => logout.mutate(undefined, { onSettled: () => router.replace("/login") })}
      >
        Cerrar sesión
      </button>
    </div>
  );
}
