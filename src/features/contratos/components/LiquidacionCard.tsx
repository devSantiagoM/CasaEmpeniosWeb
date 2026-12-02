import { Card } from "@/components/ui/Card";
import type { Liquidacion } from "@/lib/api/types";
import { formatFecha, formatMonto } from "@/lib/format";

export function LiquidacionCard({ liquidacion, titulo }: { liquidacion: Liquidacion; titulo?: string }) {
  const m = liquidacion.moneda;
  const filas: [string, number, string?][] = [
    ["Interés corriente", liquidacion.interesCorriente, `${liquidacion.periodosCorrientes} período(s)`],
    ["Conservación", liquidacion.conservacion],
    ["Gasto de tasación", liquidacion.gastoTasacion],
    ["Interés moratorio", liquidacion.interesMoratorio, liquidacion.periodosMora ? `${liquidacion.periodosMora} período(s) de mora` : undefined],
    ["Interés punitorio", liquidacion.interesPunitorio],
  ];

  return (
    <Card title={titulo ?? `Liquidación al ${formatFecha(liquidacion.fecha)}`}>
      <dl className="space-y-1.5 text-sm">
        {filas
          .filter(([, monto]) => monto > 0)
          .map(([concepto, monto, nota]) => (
            <div key={concepto} className="flex justify-between gap-4">
              <dt className="text-stone-600">
                {concepto}
                {nota ? <span className="ml-1 text-xs text-stone-400">({nota})</span> : null}
              </dt>
              <dd className="tabular whitespace-nowrap">{formatMonto(monto, m)}</dd>
            </div>
          ))}
        <div className="flex justify-between gap-4 border-t border-stone-200 pt-1.5 font-medium">
          <dt>Intereses y cargos (para renovar)</dt>
          <dd className="tabular whitespace-nowrap">{formatMonto(liquidacion.interesesYCargos, m)}</dd>
        </div>
        <div className="flex justify-between gap-4 text-stone-600">
          <dt>Capital</dt>
          <dd className="tabular whitespace-nowrap">{formatMonto(liquidacion.capital, m)}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-stone-200 pt-1.5 text-base font-semibold">
          <dt>Total para rescatar</dt>
          <dd className="tabular whitespace-nowrap">{formatMonto(liquidacion.totalRescate, m)}</dd>
        </div>
        {liquidacion.diasAtraso > 0 ? (
          <p className="pt-1 text-xs text-amber-700">{liquidacion.diasAtraso} días de atraso.</p>
        ) : null}
      </dl>
    </Card>
  );
}
