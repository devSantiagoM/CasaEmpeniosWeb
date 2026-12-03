import type { MetadataRoute } from "next";

/** Aplicación interna: ningún buscador debe indexarla. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
