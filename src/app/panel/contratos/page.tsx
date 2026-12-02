import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Card, PageHeader } from "@/components/ui/Card";
import { ContratosTable } from "@/features/contratos/components/ContratosTable";

export const metadata: Metadata = { title: "Contratos" };

export default function ContratosPage() {
  return (
    <>
      <PageHeader
        title="Contratos"
        description="Préstamos prendarios vigentes, vencidos y cerrados."
        actions={<ButtonLink href="/panel/contratos/nuevo">Nuevo contrato</ButtonLink>}
      />
      <Card>
        <ContratosTable />
      </Card>
    </>
  );
}
