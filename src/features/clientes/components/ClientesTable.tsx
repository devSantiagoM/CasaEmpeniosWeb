"use client";

import { useDeferredValue, useState } from "react";
import { Input } from "@/components/ui/Field";
import { Cargando, ErrorAlert, Vacio } from "@/components/ui/Feedback";
import { Table, Td, Th } from "@/components/ui/Table";
import { formatFecha } from "@/lib/format";
import { useBuscarClientes } from "../hooks";

export function ClientesTable() {
  const [busqueda, setBusqueda] = useState("");
  const q = useDeferredValue(busqueda.trim());
  const { data, error, isPending } = useBuscarClientes(q);

  return (
    <div className="space-y-4">
      <Input
        type="search"
        placeholder="Buscar por nombre o cédula…"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        className="max-w-md"
      />
      <ErrorAlert error={error} />
      {isPending ? (
        <Cargando />
      ) : data && data.items.length > 0 ? (
        <Table>
          <thead>
            <tr>
              <Th>Cédula</Th>
              <Th>Nombre</Th>
              <Th>Domicilio</Th>
              <Th>Teléfono</Th>
              <Th>Registrado</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {data.items.map((c) => (
              <tr key={c.id}>
                <Td className="font-mono">{c.cedula}</Td>
                <Td className="font-medium">{c.nombreCompleto}</Td>
                <Td>{c.domicilio}</Td>
                <Td>{c.telefono ?? "—"}</Td>
                <Td>{formatFecha(c.registradoEn)}</Td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <Vacio>No hay clientes que coincidan.</Vacio>
      )}
      {data ? <p className="text-xs text-stone-500">{data.total} clientes</p> : null}
    </div>
  );
}
