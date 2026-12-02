import type { ReactNode } from "react";
import { ApiError } from "@/lib/api/client";

/** Muestra un error de la API (ProblemDetails) o cualquier otro error. */
export function ErrorAlert({ error }: { error: unknown }) {
  if (!error) return null;

  const mensaje = error instanceof Error ? error.message : "Ocurrió un error inesperado.";
  const detalles = error instanceof ApiError ? error.validationMessages : [];

  return (
    <div role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
      <p className="font-medium">{mensaje}</p>
      {detalles.length > 0 ? (
        <ul className="mt-1 list-inside list-disc">
          {detalles.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function SuccessAlert({ children }: { children: ReactNode }) {
  return (
    <div role="status" className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
      {children}
    </div>
  );
}

export function Cargando({ texto = "Cargando…" }: { texto?: string }) {
  return <p className="py-6 text-center text-sm text-stone-500">{texto}</p>;
}

export function Vacio({ children }: { children: ReactNode }) {
  return <p className="py-6 text-center text-sm text-stone-500">{children}</p>;
}
