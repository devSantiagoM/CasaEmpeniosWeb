import type { ProblemDetails } from "./types";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly problem: ProblemDetails,
  ) {
    super(problem.detail ?? problem.title ?? `Error ${status}`);
    this.name = "ApiError";
  }

  /** Mensajes de validación de FluentValidation, aplanados. */
  get validationMessages(): string[] {
    return Object.values(this.problem.errors ?? {}).flat();
  }
}

type ApiInit = Omit<RequestInit, "body"> & { json?: unknown };

/**
 * Cliente para el navegador. Las rutas son relativas (/api/...): Next las reenvía a la API
 * y la cookie de sesión viaja sola.
 */
export async function api<T>(path: string, init: ApiInit = {}): Promise<T> {
  const { json, headers, ...rest } = init;

  const response = await fetch(path, {
    ...rest,
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      ...(json !== undefined ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
    body: json !== undefined ? JSON.stringify(json) : undefined,
  });

  if (response.status === 401 && typeof window !== "undefined" && !path.startsWith("/api/auth/login")) {
    const next = encodeURIComponent(window.location.pathname + window.location.search);
    // Fuera de React (no hay router): una navegación completa además limpia el estado de la sesión vencida.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign(`/login?next=${next}`);
  }

  if (!response.ok) {
    throw new ApiError(response.status, await leerProblema(response));
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

async function leerProblema(response: Response): Promise<ProblemDetails> {
  try {
    return (await response.json()) as ProblemDetails;
  } catch {
    return { status: response.status, title: response.statusText || "Error de red" };
  }
}

export function queryString(params: Record<string, string | number | null | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, String(value));
    }
  }
  const text = search.toString();
  return text ? `?${text}` : "";
}
