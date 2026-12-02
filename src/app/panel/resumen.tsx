"use client";

import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { tieneRol } from "@/features/auth/api";
import { useUsuarioActual } from "@/features/auth/hooks";
import { SaldoCards } from "@/features/caja/components/SaldoCards";
import { useContratos } from "@/features/contratos/hooks";

export function ResumenPanel() {
  const { data: usuario } = useUsuarioActual();
  const vigentes = useContratos({ estado: "Vigente" });
  const vencidos = useContratos({ estado: "Vencido" });
  const remate = useContratos({ estado: "HabilitadoParaRemate" });

  const indicadores = [
    { label: "Contratos vigentes", valor: vigentes.data?.total, href: "/panel/contratos" },
    { label: "Vencidos (en mora)", valor: vencidos.data?.total, href: "/panel/contratos" },
    { label: "Habilitados para remate", valor: remate.data?.total, href: "/panel/contratos" },
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
        {indicadores.map((i) => (
          <div key={i.label} className="rounded-lg border border-stone-200 bg-white p-5 shadow-xs">
            <p className="text-xs uppercase tracking-wide text-stone-500">{i.label}</p>
            <p className="tabular mt-1 text-3xl font-semibold">{i.valor ?? "…"}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {tieneRol(usuario, "Tasador") ? <ButtonLink href="/panel/contratos/nuevo">Nuevo contrato</ButtonLink> : null}
        <ButtonLink variante="secundario" href="/panel/clientes/nuevo">
          Nuevo cliente
        </ButtonLink>
      </div>

      {tieneRol(usuario, "Cajero") ? (
        <Card title="Caja">
          <SaldoCards />
        </Card>
      ) : null}
    </div>
  );
}
