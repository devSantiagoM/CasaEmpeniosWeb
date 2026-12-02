"use client";

import { useQuery } from "@tanstack/react-query";
import { cajaApi } from "./api";

export const cajaKeys = {
  todos: ["caja"] as const,
  movimientos: (desde: string, hasta: string) => ["caja", "movimientos", desde, hasta] as const,
  saldo: ["caja", "saldo"] as const,
};

export function useMovimientos(desde: string, hasta: string) {
  return useQuery({
    queryKey: cajaKeys.movimientos(desde, hasta),
    queryFn: () => cajaApi.movimientos(desde, hasta),
    refetchInterval: 15_000,
  });
}

export function useSaldo(enabled = true) {
  return useQuery({
    queryKey: cajaKeys.saldo,
    queryFn: cajaApi.saldo,
    enabled,
    refetchInterval: 15_000,
  });
}
