"use client";

import { useQuery } from "@tanstack/react-query";
import { ventasApi } from "./api";

export const ventasKeys = {
  articulos: ["ventas", "articulos"] as const,
};

export function useArticulosEnVenta() {
  return useQuery({
    queryKey: ventasKeys.articulos,
    queryFn: ventasApi.articulos,
  });
}
