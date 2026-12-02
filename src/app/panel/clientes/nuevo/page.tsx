import type { Metadata } from "next";
import { Card, PageHeader } from "@/components/ui/Card";
import { ClienteForm } from "@/features/clientes/components/ClienteForm";

export const metadata: Metadata = { title: "Nuevo cliente" };

export default function NuevoClientePage() {
  return (
    <>
      <PageHeader title="Nuevo cliente" description="Los datos de la cédula se copian en cada comprobante de empeño." />
      <Card>
        <ClienteForm />
      </Card>
    </>
  );
}
