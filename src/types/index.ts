export type Rol = "ADMIN" | "PROVEEDOR";

export type EstadoEtapa =
  | "BLOQUEADA"
  | "PENDIENTE"
  | "EN_REVISION"
  | "APROBADA"
  | "RECHAZADA"
  | "OMITIDA";

export type ActorEtapa = "PROVEEDOR" | "EMPRESA" | "AMBOS";

// Refleja los valores aceptados por ?estado= en GET /procesos y GET /admin/procesos.
export type EstadoProcesoFiltro = "pendientes" | "finalizados" | "todos";

export interface Proveedor {
  id: string;
  razonSocial: string;
  ruc: string;
}

export interface Usuario {
  userId: string;
  email: string;
  rol: Rol;
  proveedorId: string | null;
  proveedor: { razonSocial: string; ruc: string } | null;
}

export interface DocumentoEtapa {
  id: string;
  nombreOriginal: string;
  tamanoBytes: number;
  createdAt: string;
  subidoPorId: string;
  slotId: string | null;
}

export interface DocumentoSlot {
  id: string;
  slug: string;
  nombre: string;
  obligatorio: boolean;
  orden: number;
  documentos: DocumentoEtapa[];
}

export interface EtapaProceso {
  procesoEtapaId: string;
  etapaId: string;
  slug: string;
  nombre: string;
  orden: number;
  actor: ActorEtapa;
  requiereAprobacion: boolean;
  omitible: boolean;
  estado: EstadoEtapa;
  motivoRechazo: string | null;
  updatedAt: string;
  documentos: DocumentoEtapa[];
  documentoSlots: DocumentoSlot[];
}

export interface Proceso {
  id: string;
  codigo: string;
  finalizado: boolean;
  finalizadoEn: string | null;
  createdAt: string;
  etapas: EtapaProceso[];
}

// Forma que devuelve GET /admin/procesos: incluye el proveedor dueño.
export interface ProcesoAdmin extends Proceso {
  proveedor: { razonSocial: string; ruc: string };
}
