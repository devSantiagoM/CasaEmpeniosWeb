"use client";

import { useDeferredValue, useState } from "react";
import { Input } from "@/components/ui/Field";
import type { ClienteDto } from "@/lib/api/types";
import { useBuscarClientes } from "../hooks";

/** Buscador para elegir el cliente de un contrato. */
export function ClienteSelector({
  value,
  onChange,
}: {
  value: ClienteDto | null;
  onChange: (cliente: ClienteDto | null) => void;
}) {
  const [busqueda, setBusqueda] = useState("");
  const q = useDeferredValue(busqueda.trim());
  const { data, isFetching } = useBuscarClientes(q);

  if (value) {
    return (
      <div className="flex items-center justify-between rounded-md border border-oro-300 bg-oro-50 px-3 py-2 text-sm">
        <div>
          <p className="font-medium">{value.nombreCompleto}</p>
          <p className="text-xs text-stone-600">
            C.I. {value.cedula} · {value.domicilio}
          </p>
        </div>
        <button type="button" className="text-xs text-stone-600 underline" onClick={() => onChange(null)}>
          Cambiar
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <Input
        type="search"
        placeholder="Buscar cliente por nombre o cédula…"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      <ul className="max-h-48 divide-y divide-stone-100 overflow-y-auto rounded-md border border-stone-200 bg-white">
        {(data?.items ?? []).map((cliente) => (
          <li key={cliente.id}>
            <button
              type="button"
              className="w-full px-3 py-2 text-left text-sm hover:bg-stone-50"
              onClick={() => onChange(cliente)}
            >
              <span className="font-medium">{cliente.nombreCompleto}</span>{" "}
              <span className="text-stone-500">· C.I. {cliente.cedula}</span>
            </button>
          </li>
        ))}
        {!isFetching && data?.items.length === 0 ? (
          <li className="px-3 py-2 text-sm text-stone-500">Sin resultados. Regístralo primero en Clientes.</li>
        ) : null}
      </ul>
    </div>
  );
}
