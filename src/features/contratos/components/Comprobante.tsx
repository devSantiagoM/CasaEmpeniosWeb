"use client";

import { Button } from "@/components/ui/Button";
import { Cargando, ErrorAlert } from "@/components/ui/Feedback";
import { empresa } from "@/config/empresa";
import { formatFecha, formatFechaHora, formatMonto, formatNumeroComprobante, formatPorcentaje } from "@/lib/format";
import { useContrato } from "../hooks";
import { categoriaLabel, describirAtributos } from "../labels";

/**
 * Comprobante de Empeño imprimible. Incluye los datos que exige la Ley 2283/03 (art. 4 y art. 8 inc. a):
 * monto y fecha, vencimiento, condiciones de pago, descripción de la prenda, nombre, domicilio y cédula del cliente,
 * intereses y cargos, y nombre, domicilio y RUC de la casa. Lleva numeración correlativa.
 */
export function Comprobante({ id }: { id: string }) {
  const { data: contrato, error, isPending } = useContrato(id);

  if (isPending) return <Cargando />;
  if (error || !contrato) return <ErrorAlert error={error} />;

  const m = contrato.moneda;

  return (
    <div className="space-y-4">
      <div className="flex justify-end gap-2 print:hidden">
        <Button onClick={() => window.print()}>Imprimir</Button>
      </div>

      <article className="mx-auto max-w-3xl space-y-6 rounded-lg border border-stone-300 bg-white p-8 text-sm print:max-w-none print:border-0 print:p-0">
        <header className="flex items-start justify-between border-b border-stone-300 pb-4">
          <div>
            <p className="text-lg font-semibold">{empresa.nombre}</p>
            <p>RUC {empresa.ruc}</p>
            <p>{empresa.domicilio}</p>
            <p>Tel. {empresa.telefono}</p>
          </div>
          <div className="text-right">
            <p className="text-xs uppercase tracking-widest text-stone-500">Comprobante de Empeño</p>
            <p className="font-mono text-2xl font-semibold">N° {formatNumeroComprobante(contrato.numeroComprobante)}</p>
            <p className="text-xs text-stone-500">Emitido {formatFechaHora(contrato.creadoEn)}</p>
          </div>
        </header>

        <section className="grid grid-cols-2 gap-x-8 gap-y-1">
          <p><span className="text-stone-500">Cliente:</span> {contrato.clienteNombre}</p>
          <p><span className="text-stone-500">C.I.:</span> {contrato.clienteCedula} (exp. {formatFecha(contrato.clienteCedulaFechaExpedicion)})</p>
          <p className="col-span-2"><span className="text-stone-500">Domicilio:</span> {contrato.clienteDomicilio}</p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold">Prendas entregadas en garantía</h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-stone-300 text-left text-xs uppercase text-stone-500">
                <th className="py-1">Descripción</th>
                <th className="py-1">Categoría</th>
                <th className="py-1 text-right">Tasación</th>
              </tr>
            </thead>
            <tbody>
              {contrato.prendas.map((p) => (
                <tr key={p.id} className="border-b border-stone-100">
                  <td className="py-1">
                    {p.descripcion}
                    {describirAtributos(p.categoria, p.atributos) ? (
                      <span className="block text-xs text-stone-500">{describirAtributos(p.categoria, p.atributos)}</span>
                    ) : null}
                  </td>
                  <td className="py-1">{categoriaLabel[p.categoria]}</td>
                  <td className="tabular py-1 text-right">{formatMonto(p.valorTasacion, m)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="grid grid-cols-2 gap-x-8 gap-y-1">
          <p><span className="text-stone-500">Monto del préstamo:</span> <strong>{formatMonto(contrato.capital, m)}</strong></p>
          <p><span className="text-stone-500">Fecha del préstamo:</span> {formatFecha(contrato.fechaInicio)}</p>
          <p><span className="text-stone-500">Plazo:</span> {contrato.plazoDias} días</p>
          <p><span className="text-stone-500">Vencimiento:</span> <strong>{formatFecha(contrato.vencimientoActual)}</strong></p>
          <p><span className="text-stone-500">Interés:</span> {formatPorcentaje(contrato.tasaInteresMensual)} mensual</p>
          <p><span className="text-stone-500">Conservación:</span> {formatPorcentaje(contrato.tasaConservacionMensual)} mensual</p>
          <p><span className="text-stone-500">Gasto de tasación:</span> {formatMonto(contrato.gastoTasacion, m)}</p>
          <p><span className="text-stone-500">Punitorio:</span> {formatPorcentaje(contrato.factorPunitorio)} del interés moratorio</p>
        </section>

        <section className="space-y-1 rounded-md bg-stone-50 p-4 text-xs text-stone-600 print:bg-white print:p-0">
          <p>Los intereses y cargos se calculan por períodos de 30 días. En caso de mora se aplica interés moratorio a la tasa pactada y un interés punitorio sobre el saldo vencido.</p>
          <p>El cliente puede cancelar el préstamo en cualquier momento, abonando capital, intereses y cargos hasta el vencimiento pactado.</p>
          <p>Si la prenda no es rescatada, podrá ser rematada pasados 60 días del vencimiento, previo aviso publicado en un diario. Hasta la publicación del aviso, el cliente puede recuperarla pagando lo adeudado.</p>
          <p>En caso de pérdida de este comprobante, el cliente debe avisar de inmediato a la casa.</p>
        </section>

        <footer className="grid grid-cols-2 gap-16 pt-12 text-center text-xs">
          <div className="border-t border-stone-400 pt-1">Firma del cliente</div>
          <div className="border-t border-stone-400 pt-1">Por {empresa.nombre}</div>
        </footer>
      </article>
    </div>
  );
}
