import type { NextConfig } from "next";

/**
 * URL de la API de .NET. En Vercel se define como variable de entorno (sin el prefijo NEXT_PUBLIC_):
 * solo la usan el servidor de Next y los rewrites, nunca el navegador.
 */
const apiUrl = (process.env.API_URL ?? "http://localhost:8080").replace(/\/$/, "");

/** Cabeceras para una aplicación interna: no se indexa, no se embebe en otros sitios, no filtra la URL. */
const cabecerasDeSeguridad = [
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "same-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  async headers() {
    return [{ source: "/:path*", headers: cabecerasDeSeguridad }];
  },

  /** Sistema de uso interno: no hay portada pública; la raíz lleva al panel (y el proxy, al login si no hay sesión). */
  async redirects() {
    return [{ source: "/", destination: "/panel", permanent: false }];
  },

  /**
   * El navegador solo habla con el dominio del front. Next reenvía /api/* a la API,
   * así la cookie httpOnly de ASP.NET Core Identity queda en este dominio y no hace falta CORS.
   */
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${apiUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
