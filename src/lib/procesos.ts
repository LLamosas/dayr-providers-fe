import type { ActorEtapa, EtapaProceso, Rol } from "../types";

// Deriva las columnas de etapa (una por cada etapa del primer proceso, en su
// orden) — mismo criterio usado por la tabla resumen y la matriz.
export function columnasDeProcesos(
  procesos: { etapas: EtapaProceso[] }[],
): EtapaProceso[] {
  const primero = procesos[0];
  if (!primero) return [];
  return [...primero.etapas].sort((a, b) => a.orden - b.orden);
}

// El botón "Finalizar" se habilita cuando ninguna etapa queda bloqueada,
// pendiente o en revisión (OMITIDA cuenta como completada, igual que APROBADA).
export function puedeFinalizarProceso(etapas: EtapaProceso[]): boolean {
  return etapas.every(
    (e) =>
      e.estado !== "BLOQUEADA" &&
      e.estado !== "PENDIENTE" &&
      e.estado !== "EN_REVISION",
  );
}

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
