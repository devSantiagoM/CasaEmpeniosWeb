import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/Card";
import { ContratoForm } from "@/features/contratos/components/ContratoForm";

export const metadata: Metadata = { title: "Nuevo contrato" };

export default function NuevoContratoPage() {
  return (
    <>
      <PageHeader
        title="Nuevo contrato"
        description="Tasación de prendas y apertura del préstamo. Las condiciones respetan los topes de la Ley 2283/03 y la Ley 2339/03."
      />
      <ContratoForm />
    </>
  );
}
