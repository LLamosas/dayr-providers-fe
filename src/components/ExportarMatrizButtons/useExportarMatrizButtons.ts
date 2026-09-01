import { useCallback } from "react";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { columnasDeProcesos } from "../../lib/procesos";
import {
  construirFilasExportMatriz,
  nombreArchivoExport,
} from "../../lib/exportarMatriz";
import type { ProcesoAdmin } from "../../types";

interface Params {
  procesos: ProcesoAdmin[];
}

// Exporta exactamente lo que la matriz tiene cargado en memoria en ese
// momento (ya filtrado por proveedor/tab desde el fetch), sin pedir nada
// nuevo al backend.
export default function useExportarMatrizButtons({ procesos }: Params) {
  const exportarExcel = useCallback(() => {
    const columnas = columnasDeProcesos(procesos);
    const { headers, rows } = construirFilasExportMatriz(procesos, columnas);

    const worksheet = XLSX.utils.aoa_to_sheet([headers, ...rows]);
    headers.forEach((_, colIndex) => {
      const cellRef = XLSX.utils.encode_cell({ r: 0, c: colIndex });
      const cell = worksheet[cellRef];
      // Negrita en el header; el build community de xlsx puede ignorar
      // estilos al escribir — no es crítico si no se aplica.
      if (cell) cell.s = { font: { bold: true } };
    });
    worksheet["!cols"] = headers.map((_, colIndex) =>
      colIndex === 0 ? { wch: 24 } : { wch: 32 },
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Matriz");
    XLSX.writeFile(workbook, nombreArchivoExport("xlsx"));
  }, [procesos]);

  const exportarPdf = useCallback(() => {
    const columnas = columnasDeProcesos(procesos);
    const { headers, rows } = construirFilasExportMatriz(procesos, columnas);

    const doc = new jsPDF({
      orientation: "landscape",
      unit: "pt",
      format: "a4",
    });
    autoTable(doc, {
      head: [headers],
      body: rows,
      styles: { fontSize: 7, cellPadding: 3, overflow: "linebreak", valign: "top" },
      headStyles: {
        fontStyle: "bold",
        fillColor: [251, 234, 234],
        textColor: [121, 31, 31],
      },
      margin: { top: 24, left: 20, right: 20 },
    });
    doc.save(nombreArchivoExport("pdf"));
  }, [procesos]);

  return { exportarExcel, exportarPdf };
}
