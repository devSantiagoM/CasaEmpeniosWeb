import { api, queryString } from "@/lib/api/client";
import type {
  ContratoDto,
  ContratoResumenDto,
  CrearContratoRequest,
  EstadoContrato,
  Moneda,
  OperacionContratoResponse,
  Pagina,
  ParametrosContrato,
} from "@/lib/api/types";

export interface FiltroContratos {
  estado?: EstadoContrato | "";
  q?: string;
  pagina?: number;
}

export const contratosApi = {
  listar: ({ estado, q, pagina = 1 }: FiltroContratos) =>
    api<Pagina<ContratoResumenDto>>(`/api/v1/contratos${queryString({ estado, q, pagina, tamanio: 20 })}`),
  obtener: (id: string) => api<ContratoDto>(`/api/v1/contratos/${id}`),
  parametros: (moneda: Moneda) => api<ParametrosContrato>(`/api/v1/contratos/parametros${queryString({ moneda })}`),
  crear: (request: CrearContratoRequest) =>
    api<{ id: string; numeroComprobante: number }>("/api/v1/contratos", { method: "POST", json: request }),
  renovar: (id: string) => api<OperacionContratoResponse>(`/api/v1/contratos/${id}/renovacion`, { method: "POST" }),
  rescatar: (id: string) => api<OperacionContratoResponse>(`/api/v1/contratos/${id}/rescate`, { method: "POST" }),
};
