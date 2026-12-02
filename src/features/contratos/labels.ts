import type { CategoriaPrenda, EstadoContrato } from "@/lib/api/types";

export const estadoLabel: Record<EstadoContrato, string> = {
  Vigente: "Vigente",
  Vencido: "Vencido",
  HabilitadoParaRemate: "Habilitado para remate",
  AvisoRematePublicado: "Aviso de remate publicado",
  Rescatado: "Rescatado",
};

export const estadoEstilo: Record<EstadoContrato, string> = {
  Vigente: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  Vencido: "bg-amber-50 text-amber-800 ring-amber-200",
  HabilitadoParaRemate: "bg-orange-50 text-orange-800 ring-orange-200",
  AvisoRematePublicado: "bg-red-50 text-red-800 ring-red-200",
  Rescatado: "bg-stone-100 text-stone-700 ring-stone-200",
};

export const categoriaLabel: Record<CategoriaPrenda, string> = {
  Joyeria: "Joyería",
  Electronica: "Electrónica",
  Electrodomestico: "Electrodoméstico",
  Herramienta: "Herramienta",
  InstrumentoMusical: "Instrumento musical",
  Otro: "Otro",
};

/**
 * Datos propios de cada categoría. Se guardan como atributos (jsonb) de la prenda.
 * Solo bienes muebles no registrables (Ley 2945/06): no hay vehículos.
 */
export const camposPorCategoria: Record<CategoriaPrenda, { clave: string; label: string }[]> = {
  Joyeria: [
    { clave: "material", label: "Material" },
    { clave: "quilates", label: "Quilates" },
    { clave: "pesoGramos", label: "Peso (g)" },
  ],
  Electronica: [
    { clave: "marca", label: "Marca" },
    { clave: "modelo", label: "Modelo" },
    { clave: "serie", label: "N° de serie / IMEI" },
  ],
  Electrodomestico: [
    { clave: "marca", label: "Marca" },
    { clave: "modelo", label: "Modelo" },
  ],
  Herramienta: [
    { clave: "marca", label: "Marca" },
    { clave: "modelo", label: "Modelo" },
  ],
  InstrumentoMusical: [
    { clave: "marca", label: "Marca" },
    { clave: "modelo", label: "Modelo" },
  ],
  Otro: [],
};

/** "pesoGramos" → "Peso (g)"; si no es un campo conocido, devuelve la clave tal cual. */
export function etiquetaAtributo(categoria: CategoriaPrenda, clave: string): string {
  return camposPorCategoria[categoria].find((c) => c.clave === clave)?.label ?? clave;
}

export function describirAtributos(categoria: CategoriaPrenda, atributos: Record<string, string>): string {
  return Object.entries(atributos)
    .filter(([, valor]) => valor.trim() !== "")
    .map(([clave, valor]) => `${etiquetaAtributo(categoria, clave)}: ${valor}`)
    .join(" · ");
}
