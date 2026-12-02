"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { ApiError } from "@/lib/api/client";

let browserQueryClient: QueryClient | undefined;

function crearQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        // No reintentar errores de negocio o de permisos: solo fallas de red/servidor.
        retry: (intentos, error) => !(error instanceof ApiError && error.status < 500) && intentos < 2,
      },
    },
  });
}

function getQueryClient() {
  // Un cliente nuevo por render en el servidor; uno solo, reutilizado, en el navegador.
  if (typeof window === "undefined") return crearQueryClient();
  browserQueryClient ??= crearQueryClient();
  return browserQueryClient;
}

export function QueryProvider({ children }: { children: ReactNode }) {
  return <QueryClientProvider client={getQueryClient()}>{children}</QueryClientProvider>;
}
