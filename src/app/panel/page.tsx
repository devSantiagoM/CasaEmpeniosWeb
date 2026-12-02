import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/Card";
import { ResumenPanel } from "./resumen";

export const metadata: Metadata = { title: "Panel" };

export default function PanelPage() {
  return (
    <>
      <PageHeader title="Panel" description="Resumen de la operación del día." />
      <ResumenPanel />
    </>
  );
}
