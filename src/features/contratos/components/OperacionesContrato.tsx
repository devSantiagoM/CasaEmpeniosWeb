"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ErrorAlert, SuccessAlert } from "@/components/ui/Feedback";
import type { ContratoDto } from "@/lib/api/types";
import { formatFecha, formatMonto } from "@/lib/format";
import { useOperacionContrato } from "../hooks";

type Operacion = "renovar" | "rescatar";

/** Botones de caja con confirmación en dos pasos: un cobro no debe dispararse por un clic accidental. */
export function OperacionesContrato({ contrato }: { contrato: ContratoDto }) {
  const [confirmando, setConfirmando] = useState<Operacion | null>(null);
  const renovar = useOperacionContrato(contrato.id, "renovar");
  const rescatar = useOperacionContrato(contrato.id, "rescatar");
  const liquidacion = contrato.liquidacionAlDia;

  if (!liquidacion) return null;

  const mutacion = confirmando === "rescatar" ? rescatar : renovar;
  const resultado = renovar.data ?? rescatar.data;
  const monto = confirmando === "rescatar" ? liquidacion.totalRescate : liquidacion.interesesYCargos;

  return (
    <div className="space-y-3">
      {confirmando ? (
        <div className="rounded-md border border-stone-300 bg-stone-50 p-4 text-sm">
          <p>
            {confirmando === "rescatar" ? "Cobrar el rescate total" : "Cobrar la renovación"}:{" "}
            <strong className="tabular">{formatMonto(monto, contrato.moneda)}</strong>
          </p>
          <div className="mt-3 flex gap-2">
            <Button
              variante={confirmando === "rescatar" ? "peligro" : "primario"}
              disabled={mutacion.isPending}
              onClick={() => mutacion.mutate(undefined, { onSettled: () => setConfirmando(null) })}
            >
              {mutacion.isPending ? "Procesando…" : "Confirmar cobro"}
            </Button>
            <Button variante="secundario" onClick={() => setConfirmando(null)} disabled={mutacion.isPending}>
              Cancelar
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          <Button variante="secundario" onClick={() => setConfirmando("renovar")}>
            Renovar ({formatMonto(liquidacion.interesesYCargos, contrato.moneda)})
          </Button>
          <Button onClick={() => setConfirmando("rescatar")}>
            Rescatar ({formatMonto(liquidacion.totalRescate, contrato.moneda)})
          </Button>
        </div>
      )}

      <ErrorAlert error={renovar.error ?? rescatar.error} />

      {resultado ? (
        <SuccessAlert>
          Cobrado {formatMonto(resultado.montoCobrado, contrato.moneda)}.{" "}
          {resultado.estado === "Rescatado"
            ? "La prenda puede entregarse al cliente."
            : `Nuevo vencimiento: ${formatFecha(resultado.vencimientoActual)}.`}{" "}
          La caja registra el movimiento en unos segundos (outbox).
        </SuccessAlert>
      ) : null}
    </div>
  );
}
