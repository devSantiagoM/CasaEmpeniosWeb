/**
 * Tipos de la API (JSON en camelCase, enums como string).
 *
 * Reflejan los DTO del backend. Con la API corriendo, `npm run gen:api` genera
 * `schema.d.ts` desde /openapi/v1.json; a partir de ahí estos tipos pueden pasar a ser alias
 * (`export type ContratoDto = components["schemas"]["ContratoDto"]`) y TypeScript marca
 * cualquier diferencia con el contrato real.
 */

export type Moneda = "PYG" | "USD";

export type EstadoContrato =
  | "Vigente"
  | "Vencido"
  | "HabilitadoParaRemate"
  | "AvisoRematePublicado"
  | "Rescatado";

export type CategoriaPrenda =
  | "Joyeria"
  | "Electronica"
  | "Electrodomestico"
  | "Herramienta"
  | "InstrumentoMusical"
  | "Otro";

export type Rol = "Admin" | "Cajero" | "Tasador";

export interface Pagina<T> {
  items: T[];
  total: number;
  numeroPagina: number;
  tamanioPagina: number;
  totalPaginas: number;
}

/** ProblemDetails (RFC 9457) que devuelve la API. */
export interface ProblemDetails {
  title?: string;
  detail?: string;
  status?: number;
  code?: string;
  errors?: Record<string, string[]>;
}

// ---- Auth ----

export interface UsuarioActual {
  id: string;
  email: string;
  nombreCompleto: string;
  roles: Rol[];
}

// ---- Clientes ----

export interface ClienteDto {
  id: string;
  cedula: string;
  cedulaFechaExpedicion: string;
  nombres: string;
  apellidos: string;
  nombreCompleto: string;
  domicilio: string;
  telefono: string | null;
  email: string | null;
  registradoEn: string;
}

export interface RegistrarClienteRequest {
  cedula: string;
  cedulaFechaExpedicion: string;
  nombres: string;
  apellidos: string;
  domicilio: string;
  telefono: string | null;
  email: string | null;
  aceptaPoliticaPrivacidad: boolean;
}

// ---- Contratos ----

export interface Liquidacion {
  fecha: string;
  moneda: Moneda;
  capital: number;
  interesCorriente: number;
  conservacion: number;
  gastoTasacion: number;
  interesMoratorio: number;
  interesPunitorio: number;
  periodosCorrientes: number;
  periodosMora: number;
  diasAtraso: number;
  interesesYCargos: number;
  totalRescate: number;
}

export interface PrendaDto {
  id: string;
  descripcion: string;
  categoria: CategoriaPrenda;
  valorTasacion: number;
  atributos: Record<string, string>;
}

export interface ContratoDto {
  id: string;
  numeroComprobante: number;
  estado: EstadoContrato;
  clienteId: string;
  clienteNombre: string;
  clienteCedula: string;
  clienteCedulaFechaExpedicion: string;
  clienteDomicilio: string;
  moneda: Moneda;
  capital: number;
  tasaInteresMensual: number;
  tasaConservacionMensual: number;
  gastoTasacion: number;
  factorPunitorio: number;
  plazoDias: number;
  fechaInicio: string;
  inicioPeriodoActual: string;
  vencimientoActual: string;
  renovaciones: number;
  fechaAvisoRemate: string | null;
  fechaCierre: string | null;
  creadoEn: string;
  creadoPor: string;
  prendas: PrendaDto[];
  liquidacionAlDia: Liquidacion | null;
}

export interface ContratoResumenDto {
  id: string;
  numeroComprobante: number;
  estado: EstadoContrato;
  clienteNombre: string;
  clienteCedula: string;
  moneda: Moneda;
  capital: number;
  vencimientoActual: string;
  prendas: string;
}

export interface ParametrosContrato {
  moneda: Moneda;
  topeTasaEfectivaAnual: number;
  tasaMensualMaxima: number;
  tasaInteresMensual: number;
  tasaConservacionMensual: number;
  factorPunitorio: number;
  plazoDias: number;
  gastoTasacion: number;
  diasPorPeriodo: number;
  diasAntesDeRemate: number;
  conservacionMaximaSobreInteres: number;
  punitorioMaximoSobreMoratorio: number;
}

export interface PrendaRequest {
  descripcion: string;
  categoria: CategoriaPrenda;
  valorTasacion: number;
  atributos: Record<string, string> | null;
}

export interface CrearContratoRequest {
  clienteId: string;
  moneda: Moneda;
  capital: number;
  plazoDias: number;
  tasaInteresMensual: number;
  tasaConservacionMensual: number;
  gastoTasacion: number;
  factorPunitorio: number;
  prendas: PrendaRequest[];
}

export interface OperacionContratoResponse {
  contratoId: string;
  numeroComprobante: number;
  estado: EstadoContrato;
  vencimientoActual: string;
  liquidacionCobrada: Liquidacion;
  montoCobrado: number;
}

// ---- Caja ----

export type TipoMovimiento = "Ingreso" | "Egreso";

export interface MovimientoDto {
  id: string;
  registradoEn: string;
  tipo: TipoMovimiento;
  concepto: string;
  moneda: Moneda;
  monto: number;
  contratoId: string | null;
  usuario: string;
}

export interface SaldoDto {
  moneda: Moneda;
  ingresos: number;
  egresos: number;
  saldo: number;
}

// ---- Ventas ----

export interface ArticuloEnVentaDto {
  id: string;
  titulo: string;
  descripcion: string;
  categoria: string;
  precio: number;
  moneda: Moneda;
  publicadoEn: string;
}
