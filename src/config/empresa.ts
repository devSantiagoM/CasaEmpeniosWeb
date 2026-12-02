/**
 * Datos de la casa de empeños que van en el comprobante (Ley 2283/03, art. 8 inc. a: nombre, domicilio y RUC).
 * Son datos ficticios para la demo: configúralos con variables de entorno en un despliegue real.
 */
export const empresa = {
  nombre: process.env.NEXT_PUBLIC_EMPRESA_NOMBRE ?? "Casa de Empeños Demo S.A.",
  ruc: process.env.NEXT_PUBLIC_EMPRESA_RUC ?? "80000000-0 (demo)",
  domicilio: process.env.NEXT_PUBLIC_EMPRESA_DOMICILIO ?? "Avda. Ejemplo 123, Asunción",
  telefono: process.env.NEXT_PUBLIC_EMPRESA_TELEFONO ?? "(021) 000 000",
};
