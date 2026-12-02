# Casa de Empeños · Web

Frontend del sistema de gestión para casas de empeño: clientes, contratos, renovaciones, rescates, caja, ventas y comprobante imprimible. Es una aplicación **de uso interno**: no tiene páginas públicas y todo exige sesión salvo el login.

> Backend: [casa-empenos-api](https://github.com/TU_USUARIO/casa-empenos-api) (.NET 10 + PostgreSQL) · Demo: _(link de Vercel)_

## Stack

- **Next.js 16** (App Router, Cache Components, Partial Prerendering) + **React 19** + **TypeScript**
- **TanStack Query** para los datos del panel
- **Tailwind CSS 4**
- Despliegue en **Vercel**

## Arquitectura

### Por funcionalidades (feature-based)

Las rutas de `app/` son delgadas: arman la página con componentes de `features/`. Cada feature tiene su cliente de API, sus hooks y sus componentes, con los mismos nombres que los módulos del backend.

```
src/
├── app/                           rutas (delgadas)
│   ├── login/                     única página sin sesión
│   └── panel/                     toda la aplicación (la raíz / redirige acá)
├── features/
│   ├── auth/       api.ts · hooks.ts · components/
│   ├── clientes/   api.ts · hooks.ts · components/
│   ├── contratos/  api.ts · hooks.ts · labels.ts · components/
│   ├── caja/       api.ts · hooks.ts · components/
│   └── ventas/     api.ts · hooks.ts · components/
├── components/ui/                 botones, campos, tablas, tarjetas
├── lib/api/                       cliente HTTP, tipos y errores (ProblemDetails)
└── proxy.ts                       todo, salvo /login, redirige al login si no hay sesión
```

### Híbrido servidor / cliente

- **En el servidor**: layouts, menú y estructura de cada página (Server Components). Se prerenderizan, así la pantalla aparece al instante. Las páginas con `[id]` usan Partial Prerendering: el shell es estático y el contenido llega por streaming.
- **En el cliente**: los datos, con TanStack Query. Son privados por usuario, cambian todo el tiempo y viajan con la cookie de sesión.

Ningún dato de negocio se renderiza en el servidor de Next: Next nunca guarda en cache información de clientes ni de contratos.

### Conexión con la API

El navegador **solo habla con el dominio del front**. `next.config.ts` reenvía `/api/*` a la API de .NET:

```ts
async rewrites() {
  return [{ source: "/api/:path*", destination: `${process.env.API_URL}/api/:path*` }];
}
```

Así la cookie httpOnly de ASP.NET Core Identity (`ce_session`) queda guardada en el dominio de Vercel: no hace falta CORS y no hay tokens en `localStorage`. `proxy.ts` hace un chequeo optimista (si no hay cookie, redirige a `/login`), y la API valida cada request (401/403).

## Seguridad

- **Sin parte pública**: la raíz `/` redirige al panel y `proxy.ts` manda al login cualquier ruta sin cookie de sesión (denegar por defecto).
- **Autorización en la API**: el chequeo de `proxy.ts` es optimista. Cada request a la API se valida en .NET (401/403), así que una cookie inventada no da acceso a ningún dato.
- **Menú por rol**: Caja solo aparece para Cajero o Admin, y los botones de cobro solo para quien puede cobrar. La API vuelve a validar el rol de todas formas.
- **No indexable**: `robots.txt` bloquea todo y cada respuesta lleva `X-Robots-Tag: noindex`.
- **Cabeceras**: no se puede embeber en otro sitio (`frame-ancestors 'none'`), `nosniff`, `Referrer-Policy: same-origin` y sin cabecera `X-Powered-By`.
- **Usuarios de demo**: el login solo los muestra con `NEXT_PUBLIC_MODO_DEMO=true` (para la demo del portafolio).

El login protege los datos, pero la aplicación sigue siendo accesible desde internet. Para limitar también quién puede abrirla, activa la protección de Vercel (contraseña o lista de IPs) o publícala detrás de una VPN.

## Cómo correrlo

```bash
cp .env.example .env.local       # API_URL=http://localhost:8080
npm install
npm run dev                      # http://localhost:3000
```

Necesita la API corriendo (en su repo: `docker compose up`). Usuarios de demo: `tasador@demo.py`, `cajero@demo.py`, `admin@demo.py`, con la contraseña que definiste en la API (`SEED_PASSWORD_DEMO`).

## Tipos desde OpenAPI

Con la API corriendo:

```bash
npm run gen:api     # genera src/lib/api/schema.d.ts desde /openapi/v1.json
```

Los tipos de `src/lib/api/types.ts` reflejan los DTO del backend. Con el esquema generado pueden pasar a ser alias (`components["schemas"]["ContratoDto"]`), y entonces un cambio en un DTO de C# hace fallar el `typecheck` del front.

## Despliegue en Vercel

1. Importar el repo en Vercel.
2. Definir `API_URL` con la URL pública de la API (por ejemplo, `https://casa-empenos-api.up.railway.app`).
   Para la demo del portafolio, agregar también `NEXT_PUBLIC_MODO_DEMO=true`.
3. Cada pull request genera una URL de preview.

## Scripts

| | |
|---|---|
| `npm run dev` | desarrollo |
| `npm run build` | build de producción |
| `npm run lint` | ESLint |
| `npm run typecheck` | tipos de rutas + `tsc` |
| `npm run gen:api` | tipos TypeScript desde el OpenAPI de la API |
