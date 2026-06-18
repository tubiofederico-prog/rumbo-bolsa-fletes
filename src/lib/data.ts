import type {
  Empresa, Transportista, Chofer, Camion, Flete, Viaje,
  Documento, Incidencia, Notificacion, Pago, AuditEvent,
} from "./types";

export const empresas: Empresa[] = [
  { id: "e1", nombre: "Agroindustrias del Valle S.A.C.", ruc: "20512345671", rubro: "Agroexportación", contacto: "María Quispe", email: "logistica@agrovalle.pe", telefono: "+51 987 654 321", direccion: "Carretera Panamericana Sur Km 294", ciudad: "Ica", estado: "aprobado", fletesPublicados: 142, rating: 4.8, desde: "Mar 2023", logoColor: "#1d40f5" },
  { id: "e2", nombre: "Molinera Norteña E.I.R.L.", ruc: "20498877123", rubro: "Molinería de arroz", contacto: "Jorge Castillo", email: "compras@molineranortena.pe", telefono: "+51 956 112 233", direccion: "Av. Industrial 1240", ciudad: "Chiclayo", estado: "aprobado", fletesPublicados: 98, rating: 4.6, desde: "Jun 2023", logoColor: "#059669" },
  { id: "e3", nombre: "Frutícola Pacífico S.A.", ruc: "20600334455", rubro: "Exportación de palta y arándano", contacto: "Lucía Ramírez", email: "ops@fruticolapacifico.pe", telefono: "+51 944 778 991", direccion: "Fundo La Esperanza, Virú", ciudad: "Trujillo", estado: "aprobado", fletesPublicados: 211, rating: 4.9, desde: "Ene 2023", logoColor: "#0891b2" },
  { id: "e4", nombre: "Café Altomayo Trading", ruc: "20577665544", rubro: "Café y cacao", contacto: "Pedro Salinas", email: "trading@altomayo.pe", telefono: "+51 933 220 110", direccion: "Jr. Comercio 455", ciudad: "Tarapoto", estado: "aprobado", fletesPublicados: 67, rating: 4.5, desde: "Set 2023", logoColor: "#b45309" },
  { id: "e5", nombre: "Insumos Agro Perú S.A.C.", ruc: "20533221100", rubro: "Fertilizantes y agroquímicos", contacto: "Ana Flores", email: "despachos@insumosagro.pe", telefono: "+51 922 334 556", direccion: "Av. Argentina 3200", ciudad: "Lima", estado: "aprobado", fletesPublicados: 178, rating: 4.7, desde: "Feb 2023", logoColor: "#7c3aed" },
  { id: "e6", nombre: "Azucarera del Sur S.A.A.", ruc: "20144556677", rubro: "Caña de azúcar", contacto: "Roberto Núñez", email: "transporte@azucarsur.pe", telefono: "+51 911 445 667", direccion: "Panamericana Norte Km 770", ciudad: "Chimbote", estado: "pendiente", fletesPublicados: 0, rating: 0, desde: "Jun 2026", logoColor: "#dc2626" },
  { id: "e7", nombre: "Granos Andinos S.R.L.", ruc: "20455667788", rubro: "Quinua y cereales andinos", contacto: "Elena Mamani", email: "logistica@granosandinos.pe", telefono: "+51 900 112 334", direccion: "Av. El Sol 890", ciudad: "Juliaca", estado: "aprobado", fletesPublicados: 54, rating: 4.4, desde: "Ago 2023", logoColor: "#ca8a04" },
  { id: "e8", nombre: "Avícola Santa Rosa S.A.C.", ruc: "20611223344", rubro: "Alimento balanceado", contacto: "Carlos Vega", email: "planta@avicolasantarosa.pe", telefono: "+51 988 776 554", direccion: "Carretera Central Km 38", ciudad: "Lima", estado: "suspendido", fletesPublicados: 23, rating: 3.9, desde: "Nov 2023", logoColor: "#475569" },
];

export const transportistas: Transportista[] = [
  { id: "t1", nombre: "Transportes Huascarán S.A.C.", ruc: "20709988776", responsable: "Víctor Rojas", email: "ops@huascarancargo.pe", telefono: "+51 987 100 200", ciudad: "Trujillo", zonas: ["Costa Norte", "Lima", "Sierra Central"], estado: "aprobado", rating: 4.9, viajesCompletados: 312, camiones: 14, choferes: 18, desde: "Ene 2023", puntualidad: 97, cumplimiento: 99, incidencias: 2, fotoColor: "#1d40f5" },
  { id: "t2", nombre: "Logística Andina E.I.R.L.", ruc: "20688776655", responsable: "Sandra Paredes", email: "flota@logandina.pe", telefono: "+51 956 300 400", ciudad: "Arequipa", zonas: ["Sur", "Sierra Sur", "Lima"], estado: "aprobado", rating: 4.7, viajesCompletados: 198, camiones: 9, choferes: 11, desde: "Abr 2023", puntualidad: 94, cumplimiento: 96, incidencias: 4, fotoColor: "#059669" },
  { id: "t3", nombre: "Carga Segura del Norte", ruc: "20655443322", responsable: "Manuel Díaz", email: "manuel@cargasegura.pe", telefono: "+51 944 500 600", ciudad: "Chiclayo", zonas: ["Costa Norte", "Selva Alta"], estado: "aprobado", rating: 4.6, viajesCompletados: 156, camiones: 7, choferes: 8, desde: "May 2023", puntualidad: 91, cumplimiento: 95, incidencias: 5, fotoColor: "#0891b2" },
  { id: "t4", nombre: "Fletes Rápidos Perú S.A.C.", ruc: "20633221144", responsable: "Diego Huamán", email: "diego@fletesrapidos.pe", telefono: "+51 933 700 800", ciudad: "Lima", zonas: ["Lima", "Costa Centro", "Costa Sur"], estado: "aprobado", rating: 4.8, viajesCompletados: 274, camiones: 11, choferes: 13, desde: "Feb 2023", puntualidad: 96, cumplimiento: 98, incidencias: 3, fotoColor: "#7c3aed" },
  { id: "t5", nombre: "Transportes El Inca", ruc: "20622110099", responsable: "Rosa Ccahuana", email: "rosa@elinca.pe", telefono: "+51 922 900 100", ciudad: "Cusco", zonas: ["Sierra Sur", "Selva Alta"], estado: "pendiente", rating: 0, viajesCompletados: 0, camiones: 3, choferes: 3, desde: "Jun 2026", puntualidad: 0, cumplimiento: 0, incidencias: 0, fotoColor: "#ca8a04" },
  { id: "t6", nombre: "Cargo Express Pacífico", ruc: "20611009988", responsable: "Fernando León", email: "fernando@cargoexpress.pe", telefono: "+51 911 200 300", ciudad: "Piura", zonas: ["Costa Norte", "Frontera Norte"], estado: "aprobado", rating: 4.3, viajesCompletados: 89, camiones: 5, choferes: 6, desde: "Jul 2023", puntualidad: 88, cumplimiento: 92, incidencias: 7, fotoColor: "#dc2626" },
];

export const choferes: Chofer[] = [
  { id: "c1", nombre: "Luis Alberto Mendoza", documento: "DNI 41223344", licencia: "A-IIIb", categoria: "Tráiler / Articulado", telefono: "+51 987 333 111", transportistaId: "t1", estado: "aprobado", rating: 4.9, viajes: 142, fotoColor: "#1d40f5" },
  { id: "c2", nombre: "Juan Carlos Pérez", documento: "DNI 40887766", licencia: "A-IIIb", categoria: "Tráiler / Articulado", telefono: "+51 956 444 222", transportistaId: "t1", estado: "aprobado", rating: 4.8, viajes: 98, fotoColor: "#059669" },
  { id: "c3", nombre: "Marco Antonio Quispe", documento: "DNI 43112255", licencia: "A-IIIa", categoria: "Camión pesado", telefono: "+51 944 555 333", transportistaId: "t2", estado: "aprobado", rating: 4.6, viajes: 76, fotoColor: "#0891b2" },
  { id: "c4", nombre: "Pedro Ramírez Soto", documento: "DNI 42556677", licencia: "A-IIIb", categoria: "Tráiler / Articulado", telefono: "+51 933 666 444", transportistaId: "t3", estado: "aprobado", rating: 4.5, viajes: 64, fotoColor: "#7c3aed" },
  { id: "c5", nombre: "Daniel Flores Vargas", documento: "DNI 44778899", licencia: "A-IIIa", categoria: "Camión pesado", telefono: "+51 922 777 555", transportistaId: "t4", estado: "pendiente", rating: 0, viajes: 0, fotoColor: "#ca8a04" },
  { id: "c6", nombre: "José Manuel Torres", documento: "DNI 41990011", licencia: "A-IIIb", categoria: "Tráiler / Articulado", telefono: "+51 911 888 666", transportistaId: "t4", estado: "aprobado", rating: 4.7, viajes: 110, fotoColor: "#dc2626" },
  { id: "c7", nombre: "Ricardo Espinoza Ruiz", documento: "DNI 43667788", licencia: "A-IIIa", categoria: "Camión pesado", telefono: "+51 900 999 777", transportistaId: "t6", estado: "suspendido", rating: 3.8, viajes: 34, fotoColor: "#475569" },
];

export const camiones: Camion[] = [
  { id: "k1", matricula: "ABC-742", tipo: "Tráiler furgón refrigerado", capacidadTon: 30, marca: "Volvo FH", anio: 2021, transportistaId: "t1", choferId: "c1", estado: "en_viaje", ubicacion: "Panamericana Sur Km 180" },
  { id: "k2", matricula: "DEF-318", tipo: "Tráiler plataforma", capacidadTon: 28, marca: "Scania R450", anio: 2020, transportistaId: "t1", choferId: "c2", estado: "disponible", ubicacion: "Trujillo - Base" },
  { id: "k3", matricula: "GHI-905", tipo: "Camión barandas", capacidadTon: 15, marca: "Hyundai HD", anio: 2019, transportistaId: "t2", choferId: "c3", estado: "en_viaje", ubicacion: "Arequipa - Salida" },
  { id: "k4", matricula: "JKL-221", tipo: "Tráiler furgón seco", capacidadTon: 30, marca: "Mercedes Actros", anio: 2022, transportistaId: "t3", choferId: "c4", estado: "disponible", ubicacion: "Chiclayo - Base" },
  { id: "k5", matricula: "MNO-660", tipo: "Cisterna granos", capacidadTon: 32, marca: "Volvo FMX", anio: 2021, transportistaId: "t4", choferId: "c6", estado: "en_viaje", ubicacion: "Lima - Salida Norte" },
  { id: "k6", matricula: "PQR-113", tipo: "Camión furgón", capacidadTon: 12, marca: "Isuzu Forward", anio: 2018, transportistaId: "t4", choferId: null, estado: "inactivo", ubicacion: "Lima - Taller" },
  { id: "k7", matricula: "STU-487", tipo: "Tráiler plataforma", capacidadTon: 28, marca: "Kenworth T800", anio: 2020, transportistaId: "t6", choferId: "c7", estado: "pendiente", ubicacion: "Piura - Base" },
  { id: "k8", matricula: "VWX-052", tipo: "Tráiler furgón refrigerado", capacidadTon: 30, marca: "Volvo FH", anio: 2023, transportistaId: "t2", choferId: null, estado: "disponible", ubicacion: "Arequipa - Base" },
];

export const fletes: Flete[] = [
  { id: "f1", codigo: "FL-2026-0412", empresaId: "e3", empresaNombre: "Frutícola Pacífico S.A.", origen: "Virú, Trujillo", destino: "Callao (Puerto)", tipoCarga: "Palta Hass (refrigerada)", pesoTon: 28, volumen: "12 pallets", precio: 4800, distanciaKm: 560, fechaCarga: "19 Jun 2026, 06:00", fechaEntrega: "20 Jun 2026, 04:00", estado: "publicado", transportistaId: null, transportistaNombre: null, observaciones: "Cadena de frío obligatoria a 4°C. Precintos de exportación.", publicadoHace: "Hace 12 min", urgente: true },
  { id: "f2", codigo: "FL-2026-0411", empresaId: "e1", empresaNombre: "Agroindustrias del Valle S.A.C.", origen: "Ica", destino: "Lima (Mercado Mayorista)", tipoCarga: "Espárrago fresco", pesoTon: 18, volumen: "Carga completa", precio: 2200, distanciaKm: 305, fechaCarga: "19 Jun 2026, 14:00", fechaEntrega: "19 Jun 2026, 22:00", estado: "publicado", transportistaId: null, transportistaNombre: null, observaciones: "Descarga nocturna en mercado.", publicadoHace: "Hace 38 min", urgente: false },
  { id: "f3", codigo: "FL-2026-0410", empresaId: "e2", empresaNombre: "Molinera Norteña E.I.R.L.", origen: "Chiclayo", destino: "Lima (Almacén central)", tipoCarga: "Arroz embolsado (50kg)", pesoTon: 30, volumen: "600 sacos", precio: 3600, distanciaKm: 770, fechaCarga: "20 Jun 2026, 08:00", fechaEntrega: "21 Jun 2026, 06:00", estado: "tomado", transportistaId: "t1", transportistaNombre: "Transportes Huascarán S.A.C.", observaciones: "Pesaje en balanza de origen y destino.", publicadoHace: "Hace 2 h", urgente: false },
  { id: "f4", codigo: "FL-2026-0409", empresaId: "e5", empresaNombre: "Insumos Agro Perú S.A.C.", origen: "Lima (Callao)", destino: "Sullana, Piura", tipoCarga: "Fertilizante (urea)", pesoTon: 30, volumen: "Carga completa", precio: 4100, distanciaKm: 980, fechaCarga: "18 Jun 2026, 20:00", fechaEntrega: "20 Jun 2026, 02:00", estado: "en_transito", transportistaId: "t4", transportistaNombre: "Fletes Rápidos Perú S.A.C.", observaciones: "Mercadería peligrosa clase IX. Documentación MTC.", publicadoHace: "Hace 1 día", urgente: false },
  { id: "f5", codigo: "FL-2026-0408", empresaId: "e4", empresaNombre: "Café Altomayo Trading", origen: "Moyobamba, San Martín", destino: "Paita (Puerto)", tipoCarga: "Café verde en sacos", pesoTon: 24, volumen: "400 sacos", precio: 5200, distanciaKm: 1120, fechaCarga: "21 Jun 2026, 07:00", fechaEntrega: "22 Jun 2026, 18:00", estado: "publicado", transportistaId: null, transportistaNombre: null, observaciones: "Lona impermeable obligatoria.", publicadoHace: "Hace 3 h", urgente: false },
  { id: "f6", codigo: "FL-2026-0407", empresaId: "e1", empresaNombre: "Agroindustrias del Valle S.A.C.", origen: "Ica", destino: "Arequipa", tipoCarga: "Uva de mesa (refrigerada)", pesoTon: 26, volumen: "10 pallets", precio: 3900, distanciaKm: 720, fechaCarga: "17 Jun 2026, 05:00", fechaEntrega: "18 Jun 2026, 01:00", estado: "entregado", transportistaId: "t2", transportistaNombre: "Logística Andina E.I.R.L.", observaciones: "Entregado conforme. Pendiente liquidación.", publicadoHace: "Hace 2 días", urgente: false },
  { id: "f7", codigo: "FL-2026-0406", empresaId: "e7", empresaNombre: "Granos Andinos S.R.L.", origen: "Juliaca", destino: "Lima", tipoCarga: "Quinua orgánica", pesoTon: 22, volumen: "440 sacos", precio: 4600, distanciaKm: 1290, fechaCarga: "16 Jun 2026, 06:00", fechaEntrega: "17 Jun 2026, 20:00", estado: "finalizado", transportistaId: "t2", transportistaNombre: "Logística Andina E.I.R.L.", observaciones: "Operación cerrada. Pago liquidado.", publicadoHace: "Hace 4 días", urgente: false },
  { id: "f8", codigo: "FL-2026-0405", empresaId: "e3", empresaNombre: "Frutícola Pacífico S.A.", origen: "Trujillo", destino: "Lima (Aeropuerto)", tipoCarga: "Arándano fresco (refrigerado)", pesoTon: 16, volumen: "8 pallets", precio: 3100, distanciaKm: 560, fechaCarga: "19 Jun 2026, 16:00", fechaEntrega: "20 Jun 2026, 02:00", estado: "publicado", transportistaId: null, transportistaNombre: null, observaciones: "Conexión con carga aérea. Ventana estricta.", publicadoHace: "Hace 1 h", urgente: true },
  { id: "f9", codigo: "FL-2026-0404", empresaId: "e2", empresaNombre: "Molinera Norteña E.I.R.L.", origen: "Lambayeque", destino: "Trujillo", tipoCarga: "Arroz a granel", pesoTon: 28, volumen: "Carga completa", precio: 1800, distanciaKm: 210, fechaCarga: "18 Jun 2026, 09:00", fechaEntrega: "18 Jun 2026, 15:00", estado: "cancelado", transportistaId: null, transportistaNombre: null, observaciones: "Cancelado por la empresa (cambio de programación).", publicadoHace: "Hace 1 día", urgente: false },
  { id: "f10", codigo: "FL-2026-0403", empresaId: "e5", empresaNombre: "Insumos Agro Perú S.A.C.", origen: "Lima", destino: "Ica", tipoCarga: "Semillas certificadas", pesoTon: 10, volumen: "Carga parcial", precio: 1400, distanciaKm: 305, fechaCarga: "20 Jun 2026, 10:00", fechaEntrega: "20 Jun 2026, 16:00", estado: "publicado", transportistaId: null, transportistaNombre: null, observaciones: "Mercadería sensible a humedad.", publicadoHace: "Hace 25 min", urgente: false },
];

export const viajes: Viaje[] = [
  {
    id: "v1", fleteId: "f4", fleteCodigo: "FL-2026-0409", empresaNombre: "Insumos Agro Perú S.A.C.",
    transportistaNombre: "Fletes Rápidos Perú S.A.C.", chofer: "José Manuel Torres", camion: "MNO-660 · Volvo FMX",
    origen: "Lima (Callao)", destino: "Sullana, Piura", estado: "en_transito", progreso: 62,
    inicio: "18 Jun 2026, 20:00", etaEntrega: "20 Jun 2026, 02:00", precio: 4100,
    eventos: [
      { hora: "18 Jun, 19:20", titulo: "Flete tomado", detalle: "Asignado a Fletes Rápidos Perú", estado: "completo" },
      { hora: "18 Jun, 20:05", titulo: "En camino a carga", detalle: "Camión salió de base", estado: "completo" },
      { hora: "18 Jun, 21:40", titulo: "Cargado", detalle: "Carga confirmada en Callao", estado: "completo" },
      { hora: "19 Jun, 03:10", titulo: "En tránsito", detalle: "Paso por Chimbote", estado: "actual" },
      { hora: "20 Jun, 02:00", titulo: "Entrega estimada", detalle: "Sullana, Piura", estado: "pendiente" },
    ],
  },
  {
    id: "v2", fleteId: "f3", fleteCodigo: "FL-2026-0410", empresaNombre: "Molinera Norteña E.I.R.L.",
    transportistaNombre: "Transportes Huascarán S.A.C.", chofer: "Luis Alberto Mendoza", camion: "ABC-742 · Volvo FH",
    origen: "Chiclayo", destino: "Lima", estado: "en_carga", progreso: 18,
    inicio: "20 Jun 2026, 08:00", etaEntrega: "21 Jun 2026, 06:00", precio: 3600,
    eventos: [
      { hora: "19 Jun, 11:00", titulo: "Flete tomado", detalle: "Asignado a Transportes Huascarán", estado: "completo" },
      { hora: "20 Jun, 07:30", titulo: "En camino a carga", detalle: "Camión llegó a planta", estado: "completo" },
      { hora: "20 Jun, 08:15", titulo: "En carga", detalle: "Cargando 600 sacos de arroz", estado: "actual" },
      { hora: "21 Jun, 06:00", titulo: "Entrega estimada", detalle: "Almacén central Lima", estado: "pendiente" },
    ],
  },
  {
    id: "v3", fleteId: "f6", fleteCodigo: "FL-2026-0407", empresaNombre: "Agroindustrias del Valle S.A.C.",
    transportistaNombre: "Logística Andina E.I.R.L.", chofer: "Marco Antonio Quispe", camion: "GHI-905 · Hyundai HD",
    origen: "Ica", destino: "Arequipa", estado: "entregado", progreso: 100,
    inicio: "17 Jun 2026, 05:00", etaEntrega: "18 Jun 2026, 01:00", precio: 3900,
    eventos: [
      { hora: "16 Jun, 18:00", titulo: "Flete tomado", detalle: "Asignado a Logística Andina", estado: "completo" },
      { hora: "17 Jun, 05:00", titulo: "Cargado", detalle: "10 pallets de uva", estado: "completo" },
      { hora: "17 Jun, 14:00", titulo: "En tránsito", detalle: "Paso por Nazca", estado: "completo" },
      { hora: "18 Jun, 00:50", titulo: "Entregado", detalle: "Recepción conforme en Arequipa", estado: "completo" },
    ],
  },
];

export const documentos: Documento[] = [
  { id: "d1", titulo: "Vigencia de poder", tipo: "Legal", entidad: "Transportes Huascarán S.A.C.", entidadTipo: "transportista", estado: "aprobado", vence: "12 Dic 2026", subido: "10 Ene 2026" },
  { id: "d2", titulo: "SOAT", tipo: "Seguro", entidad: "Camión ABC-742", entidadTipo: "camion", estado: "aprobado", vence: "30 Set 2026", subido: "01 Oct 2025" },
  { id: "d3", titulo: "Revisión técnica", tipo: "Vehicular", entidad: "Camión GHI-905", entidadTipo: "camion", estado: "vencido", vence: "05 Jun 2026", subido: "06 Jun 2025" },
  { id: "d4", titulo: "Licencia de conducir A-IIIb", tipo: "Habilitación", entidad: "Luis Alberto Mendoza", entidadTipo: "chofer", estado: "aprobado", vence: "22 Mar 2028", subido: "23 Mar 2023" },
  { id: "d5", titulo: "Ficha RUC", tipo: "Tributario", entidad: "Frutícola Pacífico S.A.", entidadTipo: "empresa", estado: "aprobado", vence: "Sin vencimiento", subido: "15 Ene 2023" },
  { id: "d6", titulo: "Póliza de carga", tipo: "Seguro", entidad: "Logística Andina E.I.R.L.", entidadTipo: "transportista", estado: "pendiente", vence: "—", subido: "16 Jun 2026" },
  { id: "d7", titulo: "Certificado MTC mercancía peligrosa", tipo: "Habilitación", entidad: "Camión MNO-660", entidadTipo: "camion", estado: "aprobado", vence: "18 Ago 2026", subido: "19 Ago 2025" },
  { id: "d8", titulo: "Licencia de conducir A-IIIa", tipo: "Habilitación", entidad: "Ricardo Espinoza Ruiz", entidadTipo: "chofer", estado: "rechazado", vence: "—", subido: "14 Jun 2026" },
  { id: "d9", titulo: "Revisión técnica", tipo: "Vehicular", entidad: "Camión STU-487", entidadTipo: "camion", estado: "pendiente", vence: "—", subido: "15 Jun 2026" },
  { id: "d10", titulo: "SOAT", tipo: "Seguro", entidad: "Camión JKL-221", entidadTipo: "camion", estado: "aprobado", vence: "14 Jul 2026", subido: "15 Jul 2025" },
];

export const incidencias: Incidencia[] = [
  { id: "i1", codigo: "INC-0231", tipo: "Demora", fleteCodigo: "FL-2026-0409", reportadoPor: "Insumos Agro Perú S.A.C.", descripcion: "Retraso de 3 horas por bloqueo en Panamericana Norte (Km 410).", estado: "en_revision", prioridad: "media", fecha: "19 Jun 2026, 04:30" },
  { id: "i2", codigo: "INC-0230", tipo: "Problema con carga", fleteCodigo: "FL-2026-0405", reportadoPor: "Frutícola Pacífico S.A.", descripcion: "Diferencia de temperatura registrada en termógrafo durante carga.", estado: "abierta", prioridad: "alta", fecha: "19 Jun 2026, 16:50" },
  { id: "i3", codigo: "INC-0229", tipo: "Problema documental", fleteCodigo: "FL-2026-0408", reportadoPor: "Plataforma Rumbo", descripcion: "Revisión técnica del camión GHI-905 vencida. Bloqueo preventivo.", estado: "abierta", prioridad: "alta", fecha: "18 Jun 2026, 09:10" },
  { id: "i4", codigo: "INC-0228", tipo: "Problema de pago", fleteCodigo: "FL-2026-0407", reportadoPor: "Logística Andina E.I.R.L.", descripcion: "Consulta sobre fecha de liquidación del flete entregado.", estado: "resuelta", prioridad: "baja", fecha: "18 Jun 2026, 12:00" },
  { id: "i5", codigo: "INC-0227", tipo: "Reclamo de empresa", fleteCodigo: "FL-2026-0404", reportadoPor: "Molinera Norteña E.I.R.L.", descripcion: "Solicitud de cancelación por cambio de programación de planta.", estado: "resuelta", prioridad: "media", fecha: "17 Jun 2026, 18:20" },
];

export const notificaciones: Notificacion[] = [
  { id: "n1", tipo: "flete", titulo: "Nuevo flete cerca tuyo", detalle: "Palta Hass · Virú → Callao · S/ 4,800", hace: "Hace 12 min", leida: false },
  { id: "n2", tipo: "tomado", titulo: "Flete tomado", detalle: "FL-2026-0410 asignado a Transportes Huascarán", hace: "Hace 2 h", leida: false },
  { id: "n3", tipo: "estado", titulo: "Cambio de estado", detalle: "FL-2026-0409 ahora En tránsito · paso por Chimbote", hace: "Hace 3 h", leida: false },
  { id: "n4", tipo: "documento", titulo: "Documento vencido", detalle: "Revisión técnica del camión GHI-905 venció", hace: "Hace 5 h", leida: true },
  { id: "n5", tipo: "incidencia", titulo: "Incidencia reportada", detalle: "INC-0230 · Problema con carga (alta prioridad)", hace: "Hace 6 h", leida: true },
  { id: "n6", tipo: "pago", titulo: "Liquidación disponible", detalle: "FL-2026-0406 · S/ 4,600 listo para liquidar", hace: "Hace 1 día", leida: true },
];

export const pagos: Pago[] = [
  { id: "p1", fleteCodigo: "FL-2026-0406", transportista: "Logística Andina E.I.R.L.", empresa: "Granos Andinos S.R.L.", monto: 4600, comision: 460, estado: "pagado", fecha: "17 Jun 2026" },
  { id: "p2", fleteCodigo: "FL-2026-0407", transportista: "Logística Andina E.I.R.L.", empresa: "Agroindustrias del Valle S.A.C.", monto: 3900, comision: 390, estado: "procesando", fecha: "18 Jun 2026" },
  { id: "p3", fleteCodigo: "FL-2026-0409", transportista: "Fletes Rápidos Perú S.A.C.", empresa: "Insumos Agro Perú S.A.C.", monto: 4100, comision: 410, estado: "retenido", fecha: "20 Jun 2026" },
  { id: "p4", fleteCodigo: "FL-2026-0410", transportista: "Transportes Huascarán S.A.C.", empresa: "Molinera Norteña E.I.R.L.", monto: 3600, comision: 360, estado: "pendiente", fecha: "21 Jun 2026" },
  { id: "p5", fleteCodigo: "FL-2026-0401", transportista: "Cargo Express Pacífico", empresa: "Café Altomayo Trading", monto: 5200, comision: 520, estado: "pagado", fecha: "14 Jun 2026" },
  { id: "p6", fleteCodigo: "FL-2026-0399", transportista: "Transportes Huascarán S.A.C.", empresa: "Frutícola Pacífico S.A.", monto: 4800, comision: 480, estado: "pagado", fecha: "12 Jun 2026" },
];

export const auditoria: AuditEvent[] = [
  { id: "a1", accion: "Flete publicado", usuario: "Frutícola Pacífico S.A.", detalle: "FL-2026-0412 · Palta Hass · Virú → Callao", tipo: "flete", fecha: "19 Jun 2026, 09:48" },
  { id: "a2", accion: "Flete tomado", usuario: "Transportes Huascarán S.A.C.", detalle: "FL-2026-0410 asignado automáticamente", tipo: "flete", fecha: "19 Jun 2026, 11:00" },
  { id: "a3", accion: "Documento aprobado", usuario: "Admin · Carla Méndez", detalle: "SOAT camión ABC-742", tipo: "documento", fecha: "19 Jun 2026, 08:15" },
  { id: "a4", accion: "Viaje finalizado", usuario: "Logística Andina E.I.R.L.", detalle: "FL-2026-0406 · Juliaca → Lima", tipo: "viaje", fecha: "17 Jun 2026, 20:30" },
  { id: "a5", accion: "Pago registrado", usuario: "Sistema Rumbo", detalle: "Liquidación FL-2026-0406 · S/ 4,600", tipo: "pago", fecha: "17 Jun 2026, 21:00" },
  { id: "a6", accion: "Usuario creado", usuario: "Admin · Carla Méndez", detalle: "Alta de transportista Transportes El Inca", tipo: "usuario", fecha: "16 Jun 2026, 15:40" },
  { id: "a7", accion: "Documento rechazado", usuario: "Admin · Carla Méndez", detalle: "Licencia de Ricardo Espinoza (ilegible)", tipo: "documento", fecha: "16 Jun 2026, 10:05" },
];

// KPIs y series para dashboards / analytics
export const kpisAdmin = {
  fletesActivos: 34,
  fletesTomados: 218,
  empresas: 142,
  transportistas: 87,
  comisiones: 184600,
  viajesEnCurso: 19,
};

export const actividadMensual = [
  { mes: "Ene", fletes: 142, comisiones: 96000 },
  { mes: "Feb", fletes: 168, comisiones: 112000 },
  { mes: "Mar", fletes: 201, comisiones: 134000 },
  { mes: "Abr", fletes: 224, comisiones: 151000 },
  { mes: "May", fletes: 268, comisiones: 172000 },
  { mes: "Jun", fletes: 291, comisiones: 184600 },
];

export const fletesPorTipo = [
  { tipo: "Perecederos", valor: 38 },
  { tipo: "Granos", valor: 27 },
  { tipo: "Insumos", valor: 19 },
  { tipo: "Otros", valor: 16 },
];

export const demandaZonas = [
  { zona: "Costa Norte", valor: 92 },
  { zona: "Lima", valor: 78 },
  { zona: "Costa Sur", valor: 64 },
  { zona: "Sierra Sur", valor: 41 },
  { zona: "Selva Alta", valor: 33 },
];

// Helpers de formato
export const soles = (n: number) =>
  "S/ " + n.toLocaleString("es-PE", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
