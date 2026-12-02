import type { Metadata } from "next";
import { Card, PageHeader } from "@/components/ui/Card";
import { ArticulosEnVentaTable } from "@/features/ventas/components/ArticulosEnVentaTable";

export const metadata: Metadata = { title: "Ventas" };

export default function VentasPage() {
  return (
    <>
      <PageHeader title="Ventas" description="Artículos disponibles para vender en el mostrador." />
      <Card>
        <ArticulosEnVentaTable />
      </Card>
    </>
  );
}
