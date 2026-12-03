import { api } from "@/lib/api/client";
import type { ArticuloEnVentaDto } from "@/lib/api/types";

export const ventasApi = {
  articulos: () => api<ArticuloEnVentaDto[]>("/api/v1/ventas/articulos"),
};
