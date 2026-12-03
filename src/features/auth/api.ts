import { api } from "@/lib/api/client";
import type { Rol, UsuarioActual } from "@/lib/api/types";

export const authApi = {
  login: (email: string, password: string) =>
    api<void>("/api/auth/login", { method: "POST", json: { email, password } }),
  logout: () => api<void>("/api/auth/logout", { method: "POST" }),
  me: () => api<UsuarioActual>("/api/auth/me"),
};

export function tieneRol(usuario: UsuarioActual | undefined, ...roles: Rol[]): boolean {
  return !!usuario && usuario.roles.some((r) => r === "Admin" || roles.includes(r));
}
