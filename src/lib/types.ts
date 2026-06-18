// Tipos del dominio Rumbo — Bolsa de Fletes Inteligente

export type Role = "admin" | "empresa" | "transportista";

export type EstadoFlete =
  | "publicado"
  | "tomado"
  | "en_carga"
  | "en_transito"
  | "entregado"
  | "finalizado"
  | "cancelado";

export type EstadoUsuario = "pendiente" | "aprobado" | "rechazado" | "suspendido";

export type EstadoCamion = "disponible" | "en_viaje" | "inactivo" | "pendiente";

export type EstadoDoc = "aprobado" | "pendiente" | "vencido" | "rechazado";

export type EstadoIncidencia = "abierta" | "en_revision" | "resuelta";

export type EstadoPago = "pendiente" | "procesando" | "pagado" | "retenido";

export interface Empresa {
  id: string;
  nombre: string;
  ruc: string;
  rubro: string;
  contacto: string;
  email: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  estado: EstadoUsuario;
  fletesPublicados: number;
  rating: number;
  desde: string;
  logoColor: string;
}

export interface Chofer {
  id: string;
  nombre: string;
  documento: string;
  licencia: string;
  categoria: string;
  telefono: string;
  transportistaId: string;
  estado: EstadoUsuario;
  rating: number;
  viajes: number;
  fotoColor: string;
}

export interface Camion {
  id: string;
  matricula: string;
  tipo: string;
  capacidadTon: number;
  marca: string;
  anio: number;
  transportistaId: string;
  choferId: string | null;
  estado: EstadoCamion;
  ubicacion: string;
}

export interface Transportista {
  id: string;
  nombre: string;
  ruc: string;
  responsable: string;
  email: string;
  telefono: string;
  ciudad: string;
  zonas: string[];
  estado: EstadoUsuario;
  rating: number;
  viajesCompletados: number;
  camiones: number;
  choferes: number;
  desde: string;
  puntualidad: number;
  cumplimiento: number;
  incidencias: number;
  fotoColor: string;
}

export interface Flete {
  id: string;
  codigo: string;
  empresaId: string;
  empresaNombre: string;
  origen: string;
  destino: string;
  tipoCarga: string;
  pesoTon: number;
  volumen: string;
  precio: number;
  distanciaKm: number;
  fechaCarga: string;
  fechaEntrega: string;
  estado: EstadoFlete;
  transportistaId: string | null;
  transportistaNombre: string | null;
  observaciones: string;
  publicadoHace: string;
  urgente: boolean;
}

export interface Viaje {
  id: string;
  fleteId: string;
  fleteCodigo: string;
  empresaNombre: string;
  transportistaNombre: string;
  chofer: string;
  camion: string;
  origen: string;
  destino: string;
  estado: EstadoFlete;
  progreso: number;
  inicio: string;
  etaEntrega: string;
  precio: number;
  eventos: { hora: string; titulo: string; detalle: string; estado: "completo" | "actual" | "pendiente" }[];
}

export interface Documento {
  id: string;
  titulo: string;
  tipo: string;
  entidad: string;
  entidadTipo: "empresa" | "transportista" | "chofer" | "camion";
  estado: EstadoDoc;
  vence: string;
  subido: string;
}

export interface Incidencia {
  id: string;
  codigo: string;
  tipo: string;
  fleteCodigo: string;
  reportadoPor: string;
  descripcion: string;
  estado: EstadoIncidencia;
  prioridad: "alta" | "media" | "baja";
  fecha: string;
}

export interface Notificacion {
  id: string;
  tipo: "flete" | "tomado" | "estado" | "documento" | "incidencia" | "pago";
  titulo: string;
  detalle: string;
  hace: string;
  leida: boolean;
}

export interface Pago {
  id: string;
  fleteCodigo: string;
  transportista: string;
  empresa: string;
  monto: number;
  comision: number;
  estado: EstadoPago;
  fecha: string;
}

export interface AuditEvent {
  id: string;
  accion: string;
  usuario: string;
  detalle: string;
  tipo: "usuario" | "documento" | "flete" | "viaje" | "pago";
  fecha: string;
}
