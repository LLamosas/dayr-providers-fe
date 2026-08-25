import type { EtapaProceso } from "../types";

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
