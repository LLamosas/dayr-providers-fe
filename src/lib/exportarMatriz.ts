import type { DocumentoEtapa, EtapaProceso, ProcesoAdmin } from "../types";
import { formatFileSize } from "./utils";

const ETIQUETA_ESTADO: Partial<Record<EtapaProceso["estado"], string>> = {
  BLOQUEADA: "Bloqueado",
  OMITIDA: "Omitido",
  PENDIENTE: "Pendiente",
  EN_REVISION: "En revisión",
  RECHAZADA: "Rechazada",
};

function lineaDocumento(doc: DocumentoEtapa, prefijo?: string): string {
  const base = `${doc.nombreOriginal} (${formatFileSize(doc.tamanoBytes)})`;
  return prefijo ? `${prefijo}: ${base}` : base;
}

// Mismo contenido que se ve en la celda de la matriz (badge de estado, o el
// listado de documentos recibidos con su peso), en forma de texto plano para
// los exports de Excel/PDF.
export function celdaEtapaTexto(etapa: EtapaProceso): string {
  if (etapa.estado !== "APROBADA") {
    return ETIQUETA_ESTADO[etapa.estado] ?? etapa.estado;
  }

  if (etapa.documentoSlots.length > 0) {
    const lineas = etapa.documentoSlots
      .filter((slot) => slot.documentos.length > 0)
      .map((slot) => lineaDocumento(slot.documentos[0], slot.nombre));
    return lineas.length > 0 ? lineas.join("\n") : "Recibido";
  }

  if (etapa.documentos.length > 0) {
    return etapa.documentos.map((doc) => lineaDocumento(doc)).join("\n");
  }

  return "Recibido";
}

export interface FilasExportMatriz {
  headers: string[];
  rows: string[][];
}

// Construye el contenido tabular (Código + una columna por etapa, sin la
// columna de Acciones) a partir de exactamente los procesos y columnas que
// la matriz tiene cargados en ese momento — mismos datos, sin pedirlos de
// nuevo al backend.
export function construirFilasExportMatriz(
  procesos: ProcesoAdmin[],
  columnas: EtapaProceso[],
): FilasExportMatriz {
  const headers = ["Código", ...columnas.map((columna) => columna.nombre)];

  const rows = procesos.map((proceso) => [
    proceso.codigo,
    ...columnas.map((columna) => {
      const etapa = proceso.etapas.find((e) => e.slug === columna.slug);
      return etapa ? celdaEtapaTexto(etapa) : "";
    }),
  ]);

  return { headers, rows };
}

export function nombreArchivoExport(extension: string): string {
  const fecha = new Date().toISOString().slice(0, 10);
  return `matriz-procesos-${fecha}.${extension}`;
}
