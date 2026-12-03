import type { Metadata } from "next";
import { Suspense } from "react";
import { Card, PageHeader } from "@/components/ui/Card";
import { Cargando } from "@/components/ui/Feedback";
import { MovimientosTable } from "@/features/caja/components/MovimientosTable";
import { SaldoCards } from "@/features/caja/components/SaldoCards";

export const metadata: Metadata = { title: "Caja" };

export default function CajaPage() {
  return (
    <>
      <PageHeader
        title="Caja"
        description="Los desembolsos, renovaciones y rescates llegan acá como eventos desde Contratos (patrón outbox)."
      />
      <div className="space-y-6">
        <SaldoCards />
        <Card title="Movimientos">
          <Suspense fallback={<Cargando />}>
            <MovimientosTable />
          </Suspense>
        </Card>
      </div>
    </>
  );
}
