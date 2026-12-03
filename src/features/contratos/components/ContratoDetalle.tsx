"use client";

import { ButtonLink } from "@/components/ui/Button";
import { Card, Dato, PageHeader } from "@/components/ui/Card";
import { Cargando, ErrorAlert } from "@/components/ui/Feedback";
import { Table, Td, Th } from "@/components/ui/Table";
import { tieneRol } from "@/features/auth/api";
import { useUsuarioActual } from "@/features/auth/hooks";
import { formatFecha, formatMonto, formatNumeroComprobante, formatPorcentaje } from "@/lib/format";
import { useContrato } from "../hooks";
import { categoriaLabel, describirAtributos } from "../labels";
import { EstadoBadge } from "./EstadoBadge";
import { LiquidacionCard } from "./LiquidacionCard";
import { OperacionesContrato } from "./OperacionesContrato";

export function ContratoDetalle({ id }: { id: string }) {
  const { data: contrato, error, isPending } = useContrato(id);
  const { data: usuario } = useUsuarioActual();

  if (isPending) return <Cargando />;
  if (error || !contrato) return <ErrorAlert error={error} />;

  const puedeCobrar = tieneRol(usuario, "Cajero");

  return (
    <>
      <PageHeader
        title={`Contrato N° ${formatNumeroComprobante(contrato.numeroComprobante)}`}
        description={
          <span className="flex items-center gap-2">
            <EstadoBadge estado={contrato.estado} /> Abierto el {formatFecha(contrato.fechaInicio)} por {contrato.creadoPor}
          </span>
        }
        actions={
          <ButtonLink variante="secundario" href={`/panel/contratos/${contrato.id}/comprobante`}>
            Comprobante
          </ButtonLink>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card title="Cliente">
            <dl className="grid gap-4 sm:grid-cols-3">
              <Dato label="Nombre">{contrato.clienteNombre}</Dato>
              <Dato label="Cédula">
                {contrato.clienteCedula} <span className="text-stone-500">(exp. {formatFecha(contrato.clienteCedulaFechaExpedicion)})</span>
              </Dato>
              <Dato label="Domicilio">{contrato.clienteDomicilio}</Dato>
            </dl>
          </Card>

          <Card title="Prendas">
            <Table>
              <thead>
                <tr>
                  <Th>Descripción</Th>
                  <Th>Categoría</Th>
                  <Th>Detalle</Th>
                  <Th className="text-right">Tasación</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {contrato.prendas.map((p) => (
                  <tr key={p.id}>
                    <Td>{p.descripcion}</Td>
                    <Td>{categoriaLabel[p.categoria]}</Td>
                    <Td className="text-xs text-stone-600">
                      {describirAtributos(p.categoria, p.atributos) || "—"}
                    </Td>
                    <Td className="tabular text-right">{formatMonto(p.valorTasacion, contrato.moneda)}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>

          <Card title="Condiciones">
            <dl className="grid gap-4 sm:grid-cols-4">
              <Dato label="Capital">{formatMonto(contrato.capital, contrato.moneda)}</Dato>
              <Dato label="Plazo">{contrato.plazoDias} días</Dato>
              <Dato label="Interés mensual">{formatPorcentaje(contrato.tasaInteresMensual)}</Dato>
              <Dato label="Conservación mensual">{formatPorcentaje(contrato.tasaConservacionMensual)}</Dato>
              <Dato label="Punitorio">{formatPorcentaje(contrato.factorPunitorio)} del moratorio</Dato>
              <Dato label="Gasto de tasación">{formatMonto(contrato.gastoTasacion, contrato.moneda)}</Dato>
              <Dato label="Vencimiento actual">{formatFecha(contrato.vencimientoActual)}</Dato>
              <Dato label="Renovaciones">{contrato.renovaciones}</Dato>
            </dl>
          </Card>
        </div>

        <aside className="space-y-4">
          {contrato.liquidacionAlDia ? (
            <>
              <LiquidacionCard liquidacion={contrato.liquidacionAlDia} />
              {puedeCobrar ? (
                <OperacionesContrato contrato={contrato} />
              ) : (
                <p className="text-xs text-stone-500">Las renovaciones y rescates los registra un cajero.</p>
              )}
            </>
          ) : (
            <Card title="Sin operaciones disponibles">
              <p className="text-sm text-stone-600">
                {contrato.estado === "Rescatado"
                  ? `Rescatado el ${formatFecha(contrato.fechaCierre)}.`
                  : `Aviso de remate publicado el ${formatFecha(contrato.fechaAvisoRemate)}: el cliente ya no puede rescatar (Ley 2283/03, art. 9).`}
              </p>
            </Card>
          )}
        </aside>
      </div>
    </>
  );
}
