import React from "react";
import { FileSpreadsheet, FileText } from "lucide-react";
import { styles } from "./styles";
import useExportarMatrizButtons from "./useExportarMatrizButtons";
import { Button } from "@/components/ui/button";
import type { ProcesoAdmin } from "../../types";

interface Props {
  procesos: ProcesoAdmin[];
}

const ExportarMatrizButtons: React.FC<Props> = ({ procesos }) => {
  const { exportarExcel, exportarPdf } = useExportarMatrizButtons({ procesos });

  return (
    <>
      <Button className={styles.excelButton} onClick={exportarExcel}>
        <FileSpreadsheet className={styles.icon} />
        Descargar Excel
      </Button>
      <Button className={styles.pdfButton} onClick={exportarPdf}>
        <FileText className={styles.icon} />
        Descargar PDF
      </Button>
    </>
  );
};

export default ExportarMatrizButtons;
