"use client";

import { Cargando, ErrorAlert, Vacio } from "@/components/ui/Feedback";
import { formatMonto } from "@/lib/format";
import { useSaldo } from "../hooks";

export function SaldoCards() {
  const { data, error, isPending } = useSaldo();

  if (isPending) return <Cargando />;
  if (error) return <ErrorAlert error={error} />;
  if (!data?.length) return <Vacio>Todavía no hay movimientos.</Vacio>;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {data.map((s) => (
        <div key={s.moneda} className="rounded-lg border border-stone-200 bg-white p-5 shadow-xs">
          <p className="text-xs uppercase tracking-wide text-stone-500">Saldo en {s.moneda === "PYG" ? "guaraníes" : "dólares"}</p>
          <p className="tabular mt-1 text-2xl font-semibold">{formatMonto(s.saldo, s.moneda)}</p>
          <p className="tabular mt-2 text-xs text-stone-500">
            Ingresos {formatMonto(s.ingresos, s.moneda)} · Egresos {formatMonto(s.egresos, s.moneda)}
          </p>
        </div>
      ))}
    </div>
  );
}
