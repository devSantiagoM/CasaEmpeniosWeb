import type { Metadata } from "next";
import { Suspense } from "react";
import { Cargando } from "@/components/ui/Feedback";
import { ContratoDetalle } from "@/features/contratos/components/ContratoDetalle";

export const metadata: Metadata = { title: "Contrato" };

export default function ContratoPage({ params }: PageProps<"/panel/contratos/[id]">) {
  return (
    <Suspense fallback={<Cargando />}>
      <Detalle params={params} />
    </Suspense>
  );
}

async function Detalle({ params }: { params: PageProps<"/panel/contratos/[id]">["params"] }) {
  const { id } = await params;
  return <ContratoDetalle id={id} />;
}
