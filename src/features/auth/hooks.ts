"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useHydrated } from "@/lib/use-hydrated";
import { authApi } from "./api";

export const authKeys = {
  me: ["auth", "me"] as const,
};

/**
 * Usuario de la sesión. Hasta que termina la hidratación devuelve undefined, igual que en el servidor,
 * para que el HTML del servidor y el primer render del cliente coincidan (el menú depende de los roles).
 */
export function useUsuarioActual() {
  const hidratado = useHydrated();
  const query = useQuery({
    queryKey: authKeys.me,
    queryFn: authApi.me,
    staleTime: 5 * 60_000,
  });

  return { ...query, data: hidratado ? query.data : undefined };
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) => authApi.login(email, password),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: authKeys.me }),
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authApi.logout,
    onSettled: () => queryClient.clear(),
  });
}
