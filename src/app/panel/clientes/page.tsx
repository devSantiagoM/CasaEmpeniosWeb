import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Card, PageHeader } from "@/components/ui/Card";
import { ClientesTable } from "@/features/clientes/components/ClientesTable";

export const metadata: Metadata = { title: "Clientes" };

export default function ClientesPage() {
  return (
    <>
      <PageHeader
        title="Clientes"
        description="Personas que empeñaron o pueden empeñar prendas."
        actions={<ButtonLink href="/panel/clientes/nuevo">Nuevo cliente</ButtonLink>}
      />
      <Card>
        <ClientesTable />
      </Card>
    </>
  );
}
