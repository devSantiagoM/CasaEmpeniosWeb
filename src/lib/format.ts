import type { Moneda } from "./api/types";

const pyg = new Intl.NumberFormat("es-PY", { maximumFractionDigits: 0 });
const usd = new Intl.NumberFormat("es-PY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = new Intl.NumberFormat("es-PY", { style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Gs. 1.080.000 · US$ 1.019,50 */
export function formatMonto(monto: number, moneda: Moneda): string {
  return moneda === "PYG" ? `Gs. ${pyg.format(monto)}` : `US$ ${usd.format(monto)}`;
}

/** 0.02 → "2,00 %" */
export function formatPorcentaje(valor: number): string {
  return pct.format(valor);
}

/**
 * "2026-12-01" → "01/12/2026". Las fechas de negocio (DateOnly) se formatean como texto
 * para que la zona horaria del navegador no corra el día.
 */
export function formatFecha(fecha: string | null | undefined): string {
  if (!fecha) return "—";
  const [anio, mes, dia] = fecha.slice(0, 10).split("-");
  return `${dia}/${mes}/${anio}`;
}

/** Fecha y hora en horario de Paraguay. */
export function formatFechaHora(instante: string): string {
  return new Intl.DateTimeFormat("es-PY", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "America/Asuncion",
  }).format(new Date(instante));
}

/** Hoy en Paraguay, como "yyyy-mm-dd". */
export function hoyEnParaguay(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Asuncion" }).format(new Date());
}

export function formatNumeroComprobante(numero: number): string {
  return numero.toString().padStart(6, "0");
}

/** Tasa mensual → tasa efectiva anual: (1 + i)^12 − 1 (misma fórmula que el backend). */
export function tasaEfectivaAnual(tasaMensual: number): number {
  return Math.pow(1 + tasaMensual, 12) - 1;
}
