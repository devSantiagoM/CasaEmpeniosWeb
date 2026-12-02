import { api, queryString } from "@/lib/api/client";
import type { ClienteDto, Pagina, RegistrarClienteRequest } from "@/lib/api/types";

export const clientesApi = {
  buscar: (q: string, pagina = 1) =>
    api<Pagina<ClienteDto>>(`/api/v1/clientes${queryString({ q, pagina, tamanio: 20 })}`),
  obtener: (id: string) => api<ClienteDto>(`/api/v1/clientes/${id}`),
  registrar: (request: RegistrarClienteRequest) =>
    api<{ id: string }>("/api/v1/clientes", { method: "POST", json: request }),
};
