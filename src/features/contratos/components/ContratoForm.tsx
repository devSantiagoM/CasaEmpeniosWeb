"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field, Input, Select } from "@/components/ui/Field";
import { ErrorAlert } from "@/components/ui/Feedback";
import { ClienteSelector } from "@/features/clientes/components/ClienteSelector";
import type { CategoriaPrenda, ClienteDto, Moneda } from "@/lib/api/types";
import { formatMonto, formatPorcentaje, tasaEfectivaAnual } from "@/lib/format";
import { useCrearContrato, useParametrosContrato } from "../hooks";
import { camposPorCategoria, categoriaLabel } from "../labels";

interface PrendaForm {
  descripcion: string;
  categoria: CategoriaPrenda;
  valorTasacion: string;
  atributos: Record<string, string>;
}

function limpiarAtributos(atributos: Record<string, string>): Record<string, string> | null {
  const conValor = Object.entries(atributos).filter(([, valor]) => valor.trim() !== "");
  return conValor.length > 0 ? Object.fromEntries(conValor) : null;
}

const prendaVacia = (): PrendaForm => ({ descripcion: "", categoria: "Joyeria", valorTasacion: "", atributos: {} });

/** Los porcentajes se escriben como 2 (= 2 %) y se envían como 0.02. */
const aFraccion = (porcentaje: string) => Number(porcentaje) / 100;
const aPorcentaje = (fraccion: number) => String(Math.round(fraccion * 100 * 10_000) / 10_000);

export function ContratoForm() {
  const router = useRouter();
  const crear = useCrearContrato();

  const [cliente, setCliente] = useState<ClienteDto | null>(null);
  const [moneda, setMoneda] = useState<Moneda>("PYG");
  const [capital, setCapital] = useState("");
  const [prendas, setPrendas] = useState<PrendaForm[]>([prendaVacia()]);

  // null = usar el valor por defecto que devuelve la API para la moneda elegida
  const [plazo, setPlazo] = useState<string | null>(null);
  const [tasa, setTasa] = useState<string | null>(null);
  const [conservacion, setConservacion] = useState<string | null>(null);
  const [punitorio, setPunitorio] = useState<string | null>(null);
  const [gastoTasacion, setGastoTasacion] = useState<string | null>(null);

  const { data: parametros, error: errorParametros } = useParametrosContrato(moneda);

  const valores = {
    plazo: plazo ?? String(parametros?.plazoDias ?? 30),
    tasa: tasa ?? (parametros ? aPorcentaje(parametros.tasaInteresMensual) : ""),
    conservacion: conservacion ?? (parametros ? aPorcentaje(parametros.tasaConservacionMensual) : ""),
    punitorio: punitorio ?? (parametros ? aPorcentaje(parametros.factorPunitorio) : ""),
    gastoTasacion: gastoTasacion ?? String(parametros?.gastoTasacion ?? 0),
  };

  const totalTasacion = prendas.reduce((suma, p) => suma + (Number(p.valorTasacion) || 0), 0);
  const tea = tasaEfectivaAnual(aFraccion(valores.tasa) || 0);
  const advertencias = [
    Number(capital) > totalTasacion && totalTasacion > 0 ? "El capital supera el valor de tasación." : null,
    parametros && tea > parametros.topeTasaEfectivaAnual
      ? `La tasa efectiva anual (${formatPorcentaje(tea)}) supera el tope del BCP (${formatPorcentaje(parametros.topeTasaEfectivaAnual)}).`
      : null,
    aFraccion(valores.conservacion) > aFraccion(valores.tasa) * 0.5
      ? "La conservación no puede superar el 50 % de la tasa de interés (Ley 2283/03, art. 4)."
      : null,
    aFraccion(valores.punitorio) > 0.3 ? "El punitorio no puede superar el 30 % del moratorio (Ley 2339/03)." : null,
  ].filter(Boolean) as string[];

  function cambiarMoneda(nueva: Moneda) {
    setMoneda(nueva);
    setTasa(null);
    setConservacion(null);
    setPunitorio(null);
    setGastoTasacion(null);
  }

  function actualizarPrenda(indice: number, cambios: Partial<PrendaForm>) {
    setPrendas((actuales) => actuales.map((p, i) => (i === indice ? { ...p, ...cambios } : p)));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!cliente) return;

    crear.mutate(
      {
        clienteId: cliente.id,
        moneda,
        capital: Number(capital),
        plazoDias: Number(valores.plazo),
        tasaInteresMensual: aFraccion(valores.tasa),
        tasaConservacionMensual: aFraccion(valores.conservacion),
        factorPunitorio: aFraccion(valores.punitorio),
        gastoTasacion: Number(valores.gastoTasacion),
        prendas: prendas.map((p) => ({
          descripcion: p.descripcion,
          categoria: p.categoria,
          valorTasacion: Number(p.valorTasacion),
          atributos: limpiarAtributos(p.atributos),
        })),
      },
      { onSuccess: ({ id }) => router.push(`/panel/contratos/${id}`) },
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <Card title="1. Cliente">
          <ClienteSelector value={cliente} onChange={setCliente} />
        </Card>

        <Card
          title="2. Prendas"
          actions={
            <Button type="button" variante="secundario" onClick={() => setPrendas((p) => [...p, prendaVacia()])}>
              + Agregar prenda
            </Button>
          }
        >
          <div className="space-y-6">
            {prendas.map((prenda, indice) => (
              <fieldset key={indice} className="grid gap-3 border-b border-stone-100 pb-5 last:border-0 sm:grid-cols-6">
                <Field label="Descripción detallada" className="sm:col-span-6">
                  <Input
                    required
                    value={prenda.descripcion}
                    onChange={(e) => actualizarPrenda(indice, { descripcion: e.target.value })}
                    placeholder="Ej.: Cadena de oro amarillo 18k, eslabón cubano, 50 cm"
                  />
                </Field>
                <Field label="Categoría" className="sm:col-span-3">
                  <Select
                    value={prenda.categoria}
                    onChange={(e) =>
                      actualizarPrenda(indice, { categoria: e.target.value as CategoriaPrenda, atributos: {} })
                    }
                  >
                    {Object.entries(categoriaLabel).map(([valor, label]) => (
                      <option key={valor} value={valor}>
                        {label}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label={`Valor de tasación (${moneda})`} className="sm:col-span-3">
                  <Input
                    required
                    type="number"
                    min="1"
                    step="any"
                    value={prenda.valorTasacion}
                    onChange={(e) => actualizarPrenda(indice, { valorTasacion: e.target.value })}
                  />
                </Field>
                {camposPorCategoria[prenda.categoria].map((campo) => (
                  <Field key={campo.clave} label={campo.label} className="sm:col-span-2">
                    <Input
                      value={prenda.atributos[campo.clave] ?? ""}
                      onChange={(e) =>
                        actualizarPrenda(indice, { atributos: { ...prenda.atributos, [campo.clave]: e.target.value } })
                      }
                    />
                  </Field>
                ))}
                {prendas.length > 1 ? (
                  <div className="sm:col-span-6">
                    <button
                      type="button"
                      className="text-xs text-red-700 underline"
                      onClick={() => setPrendas((p) => p.filter((_, i) => i !== indice))}
                    >
                      Quitar prenda
                    </button>
                  </div>
                ) : null}
              </fieldset>
            ))}
          </div>
        </Card>

        <Card title="3. Condiciones">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Moneda">
              <Select value={moneda} onChange={(e) => cambiarMoneda(e.target.value as Moneda)}>
                <option value="PYG">Guaraníes (PYG)</option>
                <option value="USD">Dólares (USD)</option>
              </Select>
            </Field>
            <Field label="Capital a prestar" hint={`Tasación total: ${formatMonto(totalTasacion, moneda)}`}>
              <Input required type="number" min="1" step="any" value={capital} onChange={(e) => setCapital(e.target.value)} />
            </Field>
            <Field label="Plazo (días)" hint="Múltiplo de 30 (Ley 2283/03, art. 4)">
              <Input required type="number" min="30" step="30" value={valores.plazo} onChange={(e) => setPlazo(e.target.value)} />
            </Field>
            <Field
              label="Interés mensual (%)"
              hint={parametros ? `Máximo: ${formatPorcentaje(parametros.tasaMensualMaxima)} mensual` : undefined}
            >
              <Input required type="number" min="0" step="0.01" value={valores.tasa} onChange={(e) => setTasa(e.target.value)} />
            </Field>
            <Field label="Conservación mensual (%)" hint="Hasta el 50 % de la tasa de interés">
              <Input
                required
                type="number"
                min="0"
                step="0.01"
                value={valores.conservacion}
                onChange={(e) => setConservacion(e.target.value)}
              />
            </Field>
            <Field label="Punitorio (% del moratorio)" hint="Hasta 30 % (Ley 2339/03)">
              <Input
                required
                type="number"
                min="0"
                max="30"
                step="1"
                value={valores.punitorio}
                onChange={(e) => setPunitorio(e.target.value)}
              />
            </Field>
            <Field label={`Gasto de tasación (${moneda})`} hint="Se cobra una sola vez">
              <Input
                required
                type="number"
                min="0"
                step="any"
                value={valores.gastoTasacion}
                onChange={(e) => setGastoTasacion(e.target.value)}
              />
            </Field>
          </div>
        </Card>
      </div>

      <aside className="space-y-4">
        <Card title="Resumen">
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-stone-600">Capital</dt>
              <dd className="tabular font-medium">{formatMonto(Number(capital) || 0, moneda)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-stone-600">Tasa efectiva anual</dt>
              <dd className="tabular">{formatPorcentaje(tea)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-stone-600">Tope BCP vigente</dt>
              <dd className="tabular">{parametros ? formatPorcentaje(parametros.topeTasaEfectivaAnual) : "…"}</dd>
            </div>
          </dl>
        </Card>

        {advertencias.length > 0 ? (
          <div className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <ul className="list-inside list-disc space-y-1">
              {advertencias.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <p className="mt-2 text-xs">La API valida estas reglas de todas formas.</p>
          </div>
        ) : null}

        <ErrorAlert error={errorParametros ?? crear.error} />

        <Button type="submit" className="w-full" disabled={!cliente || crear.isPending}>
          {crear.isPending ? "Abriendo contrato…" : "Abrir contrato"}
        </Button>
        {!cliente ? <p className="text-center text-xs text-stone-500">Elige un cliente para continuar.</p> : null}
      </aside>
    </form>
  );
}
