export type Rol = "ADMIN" | "PROVEEDOR";

export type EstadoEtapa =
  | "BLOQUEADA"
  | "PENDIENTE"
  | "EN_REVISION"
  | "APROBADA"
  | "RECHAZADA";

export type ActorEtapa = "PROVEEDOR" | "EMPRESA";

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
}

export interface EtapaProceso {
  procesoEtapaId: string;
  etapaId: string;
  slug: string;
  nombre: string;
  orden: number;
  actor: ActorEtapa;
  requiereAprobacion: boolean;
  estado: EstadoEtapa;
  motivoRechazo: string | null;
  updatedAt: string;
  documentos: DocumentoEtapa[];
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
