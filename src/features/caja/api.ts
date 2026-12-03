import { api, queryString } from "@/lib/api/client";
import type { MovimientoDto, SaldoDto } from "@/lib/api/types";

export const cajaApi = {
  movimientos: (desde: string, hasta: string) =>
    api<MovimientoDto[]>(`/api/v1/caja/movimientos${queryString({ desde, hasta })}`),
  saldo: () => api<SaldoDto[]>("/api/v1/caja/saldo"),
};
