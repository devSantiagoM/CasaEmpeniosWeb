import { NextResponse, type NextRequest } from "next/server";

/** Nombre de la cookie que emite ASP.NET Core Identity (AuthSetup.CookieName en la API). */
const COOKIE_SESION = "ce_session";

/**
 * Sistema de uso interno: toda página exige sesión, salvo /login.
 * Es un chequeo optimista (solo mira si existe la cookie); la autorización real la hace la API
 * en cada request (401/403), así que una cookie falsa no da acceso a ningún dato.
 */
export function proxy(request: NextRequest) {
  if (!request.cookies.has(COOKIE_SESION)) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
    return NextResponse.redirect(login);
  }

  return NextResponse.next();
}

export const config = {
  // Denegar por defecto: corre en todas las rutas excepto el login, la API (la protege .NET) y los archivos estáticos.
  matcher: ["/((?!login|api|_next/static|_next/image|favicon.ico|robots.txt).*)"],
};
