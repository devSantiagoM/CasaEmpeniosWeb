import type { Metadata } from "next";
import { Suspense } from "react";
import { Cargando } from "@/components/ui/Feedback";
import { Comprobante } from "@/features/contratos/components/Comprobante";

export const metadata: Metadata = { title: "Comprobante de empeño" };

export default function ComprobantePage({ params }: PageProps<"/panel/contratos/[id]/comprobante">) {
  return (
    <Suspense fallback={<Cargando />}>
      <ComprobanteDesdeParams params={params} />
    </Suspense>
  );
}

async function ComprobanteDesdeParams({
  params,
}: {
  params: PageProps<"/panel/contratos/[id]/comprobante">["params"];
}) {
  const { id } = await params;
  return <Comprobante id={id} />;
}
