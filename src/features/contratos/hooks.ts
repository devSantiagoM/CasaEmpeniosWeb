"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CrearContratoRequest, Moneda } from "@/lib/api/types";
import { cajaKeys } from "@/features/caja/hooks";
import { contratosApi, type FiltroContratos } from "./api";

export const contratosKeys = {
  todos: ["contratos"] as const,
  lista: (filtro: FiltroContratos) => ["contratos", "lista", filtro] as const,
  detalle: (id: string) => ["contratos", "detalle", id] as const,
  parametros: (moneda: Moneda) => ["contratos", "parametros", moneda] as const,
};

export function useContratos(filtro: FiltroContratos) {
  return useQuery({
    queryKey: contratosKeys.lista(filtro),
    queryFn: () => contratosApi.listar(filtro),
    placeholderData: keepPreviousData,
  });
}

export function useContrato(id: string) {
  return useQuery({
    queryKey: contratosKeys.detalle(id),
    queryFn: () => contratosApi.obtener(id),
  });
}

export function useParametrosContrato(moneda: Moneda) {
  return useQuery({
    queryKey: contratosKeys.parametros(moneda),
    queryFn: () => contratosApi.parametros(moneda),
    staleTime: 10 * 60_000,
  });
}

export function useCrearContrato() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (request: CrearContratoRequest) => contratosApi.crear(request),
    onSuccess: () => invalidar(queryClient),
  });
}

/** Renovar y rescatar mueven la caja: se invalida también su cache. */
export function useOperacionContrato(id: string, operacion: "renovar" | "rescatar") {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => (operacion === "renovar" ? contratosApi.renovar(id) : contratosApi.rescatar(id)),
    onSuccess: () => invalidar(queryClient),
  });
}

function invalidar(queryClient: ReturnType<typeof useQueryClient>) {
  // La caja se actualiza vía outbox unos segundos después; se refresca ahora y otra vez enseguida.
  void queryClient.invalidateQueries({ queryKey: contratosKeys.todos });
  void queryClient.invalidateQueries({ queryKey: cajaKeys.todos });
  setTimeout(() => void queryClient.invalidateQueries({ queryKey: cajaKeys.todos }), 3_000);
}
