"use client";

import Link from "next/link";
import { use, useState } from "react";
import { browser } from "react-dom";
import { Field, Input } from "@/components/ui/Field";
import { Cargando, ErrorAlert, Vacio } from "@/components/ui/Feedback";
import { Table, Td, Th } from "@/components/ui/Table";
import { formatFechaHora, formatMonto, hoyEnParaguay } from "@/lib/format";
import { useMovimientos } from "../hooks";

/** Usa la fecha de hoy en Paraguay: se renderiza solo en el navegador (no en el prerender). */
export function MovimientosTable() {
  use(browser("El rango por defecto depende de la fecha actual."));
  const [desde, setDesde] = useState(hoyEnParaguay);
  const [hasta, setHasta] = useState(hoyEnParaguay);
  const { data, error, isPending } = useMovimientos(desde, hasta);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <Field label="Desde">
          <Input type="date" value={desde} onChange={(e) => setDesde(e.target.value)} />
        </Field>
        <Field label="Hasta">
          <Input type="date" value={hasta} onChange={(e) => setHasta(e.target.value)} />
        </Field>
      </div>

      <ErrorAlert error={error} />

      {isPending ? (
        <Cargando />
      ) : data && data.length > 0 ? (
        <Table>
          <thead>
            <tr>
              <Th>Fecha</Th>
              <Th>Concepto</Th>
              <Th>Usuario</Th>
              <Th className="text-right">Ingreso</Th>
              <Th className="text-right">Egreso</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {data.map((m) => (
              <tr key={m.id}>
                <Td className="whitespace-nowrap">{formatFechaHora(m.registradoEn)}</Td>
                <Td>
                  {m.contratoId ? (
                    <Link href={`/panel/contratos/${m.contratoId}`} className="underline-offset-2 hover:underline">
                      {m.concepto}
                    </Link>
                  ) : (
                    m.concepto
                  )}
                </Td>
                <Td className="text-xs text-stone-500">{m.usuario}</Td>
                <Td className="tabular text-right text-emerald-700">
                  {m.tipo === "Ingreso" ? formatMonto(m.monto, m.moneda) : ""}
                </Td>
                <Td className="tabular text-right text-red-700">
                  {m.tipo === "Egreso" ? formatMonto(m.monto, m.moneda) : ""}
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <Vacio>No hay movimientos en el período.</Vacio>
      )}
    </div>
  );
}
