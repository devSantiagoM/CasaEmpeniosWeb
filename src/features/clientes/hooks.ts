"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { RegistrarClienteRequest } from "@/lib/api/types";
import { clientesApi } from "./api";

export const clientesKeys = {
  todos: ["clientes"] as const,
  busqueda: (q: string, pagina: number) => ["clientes", "busqueda", q, pagina] as const,
};

export function useBuscarClientes(q: string, pagina = 1) {
  return useQuery({
    queryKey: clientesKeys.busqueda(q, pagina),
    queryFn: () => clientesApi.buscar(q, pagina),
    placeholderData: keepPreviousData,
  });
}

export function useRegistrarCliente() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (request: RegistrarClienteRequest) => clientesApi.registrar(request),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: clientesKeys.todos }),
  });
}
