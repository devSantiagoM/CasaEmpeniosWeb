"use client";

import { Cargando, ErrorAlert, Vacio } from "@/components/ui/Feedback";
import { Table, Td, Th } from "@/components/ui/Table";
import { formatFecha, formatMonto } from "@/lib/format";
import { useArticulosEnVenta } from "../hooks";

export function ArticulosEnVentaTable() {
  const { data, error, isPending } = useArticulosEnVenta();

  if (isPending) return <Cargando />;
  if (error) return <ErrorAlert error={error} />;
  if (!data?.length) return <Vacio>No hay artículos a la venta.</Vacio>;

  return (
    <Table>
      <thead>
        <tr>
          <Th>Artículo</Th>
          <Th>Categoría</Th>
          <Th>Publicado</Th>
          <Th className="text-right">Precio</Th>
        </tr>
      </thead>
      <tbody className="divide-y divide-stone-100">
        {data.map((a) => (
          <tr key={a.id}>
            <Td>
              <p className="font-medium">{a.titulo}</p>
              <p className="text-xs text-stone-500">{a.descripcion}</p>
            </Td>
            <Td>{a.categoria}</Td>
            <Td>{formatFecha(a.publicadoEn)}</Td>
            <Td className="tabular whitespace-nowrap text-right">{formatMonto(a.precio, a.moneda)}</Td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
