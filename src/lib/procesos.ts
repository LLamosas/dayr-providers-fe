import type { ActorEtapa, EtapaProceso, Rol } from "../types";

// AMBOS habilita tanto al proveedor como al admin a actuar sobre la etapa.
export function actorPermiteRol(actor: ActorEtapa, rol: Rol | undefined): boolean {
  if (!rol) return false;
  if (actor === "AMBOS") return true;
  if (actor === "PROVEEDOR") return rol === "PROVEEDOR";
  return rol === "ADMIN";
}

// Misma regla que el backend (puedeResubirseDocumento en procesos.service.ts):
// solo se puede corregir el documento de una etapa APROBADA, y solo si la
// siguiente etapa (por orden) no existe (última del flujo) o sigue PENDIENTE.
export function puedeResubirDocumento(etapa: EtapaProceso, etapas: EtapaProceso[]): boolean {
  if (etapa.estado !== "APROBADA") return false;
  const siguiente = etapas
    .filter((e) => e.orden > etapa.orden)
    .sort((a, b) => a.orden - b.orden)[0];
  return !siguiente || siguiente.estado === "PENDIENTE";
}
