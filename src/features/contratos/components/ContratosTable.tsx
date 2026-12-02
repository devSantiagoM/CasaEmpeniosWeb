"use client";

import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { Input, Select } from "@/components/ui/Field";
import { Cargando, ErrorAlert, Vacio } from "@/components/ui/Feedback";
import { Table, Td, Th } from "@/components/ui/Table";
import type { EstadoContrato } from "@/lib/api/types";
import { formatFecha, formatMonto, formatNumeroComprobante } from "@/lib/format";
import { useContratos } from "../hooks";
import { estadoLabel } from "../labels";
import { EstadoBadge } from "./EstadoBadge";

export function ContratosTable() {
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState<EstadoContrato | "">("");
  const q = useDeferredValue(busqueda.trim());
  const { data, error, isPending } = useContratos({ q, estado });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <Input
          type="search"
          placeholder="N° de comprobante, cédula o nombre…"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="max-w-sm"
        />
        <Select value={estado} onChange={(e) => setEstado(e.target.value as EstadoContrato | "")} className="max-w-xs">
          <option value="">Todos los estados</option>
          {Object.entries(estadoLabel).map(([valor, label]) => (
            <option key={valor} value={valor}>
              {label}
            </option>
          ))}
        </Select>
      </div>

      <ErrorAlert error={error} />

      {isPending ? (
        <Cargando />
      ) : data && data.items.length > 0 ? (
        <Table>
          <thead>
            <tr>
              <Th>N°</Th>
              <Th>Cliente</Th>
              <Th>Prendas</Th>
              <Th className="text-right">Capital</Th>
              <Th>Vence</Th>
              <Th>Estado</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {data.items.map((c) => (
              <tr key={c.id} className="hover:bg-stone-50">
                <Td className="font-mono">
                  <Link href={`/panel/contratos/${c.id}`} className="text-oro-700 underline-offset-2 hover:underline">
                    {formatNumeroComprobante(c.numeroComprobante)}
                  </Link>
                </Td>
                <Td>
                  <p className="font-medium">{c.clienteNombre}</p>
                  <p className="text-xs text-stone-500">C.I. {c.clienteCedula}</p>
                </Td>
                <Td className="max-w-xs truncate">{c.prendas}</Td>
                <Td className="tabular text-right">{formatMonto(c.capital, c.moneda)}</Td>
                <Td>{formatFecha(c.vencimientoActual)}</Td>
                <Td>
                  <EstadoBadge estado={c.estado} />
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <Vacio>No hay contratos que coincidan.</Vacio>
      )}
    </div>
  );
}
