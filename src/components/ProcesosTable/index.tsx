import React from "react";
import { Eye, UploadCloud } from "lucide-react";
import { styles } from "./styles";
import useProcesosTable from "./useProcesosTable";
import SubirDocumentoModal from "../SubirDocumentoModal";
import VerDocumentosModal from "../VerDocumentosModal";
import type { DocumentoEtapa, EstadoProcesoFiltro, Proceso } from "../../types";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import CargarOfrecimientoButton from "../CargarOfrecimientoButton";

interface ProcesosTableProps {
  procesos: Proceso[];
  onRefetch: () => void;
  estado: EstadoProcesoFiltro;
}

const ProcesosTable: React.FC<ProcesosTableProps> = ({
  procesos,
  onRefetch,
  estado,
}) => {
  const { celdaSeleccionada, closeModal, handleUpload } = useProcesosTable({
    procesos,
    onRefetch,
  });

  const [docsModal, setDocsModal] = React.useState<{
    procesoId: string;
    etapaId: string;
    documentos: DocumentoEtapa[];
    puedeResubir: boolean;
  } | null>(null);

  if (procesos.length === 0 && estado === "finalizados") {
    return (
      <div className={styles.wrapper}>
        <p className={styles.emptySimple}>
          No hay procesos finalizados todavía.
        </p>
      </div>
    );
  }

  if (procesos.length === 0) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.emptyState}>
          <div className={styles.emptyStateIconWrapper}>
            <UploadCloud className={styles.emptyStateIcon} />
          </div>
          <p className={styles.emptyStateTitle}>Sube tu primer ofrecimiento</p>
          <p className={styles.emptyStateDescription}>
            Así se inicia el seguimiento de tu proceso de compra.
          </p>
          <div className={styles.emptyStateAction}>
            <CargarOfrecimientoButton
              onSuccess={onRefetch}
              variant="emptyState"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Procesos</h2>
        <div>
          <CargarOfrecimientoButton onSuccess={onRefetch} />
        </div>
      </div>

      <Table className="shadow-sm bg-white border border-gray-200">
        <TableHeader>
          <TableRow className={styles.headerRow}>
            <TableHead className={styles.th}>Código</TableHead>
            <TableHead className={styles.th}>Etapa actual</TableHead>
            <TableHead className={styles.th}>Progreso</TableHead>
            <TableHead className={styles.th}>Detalle</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {procesos.map((proceso, idx) => {
            const etapas = [...proceso.etapas].sort(
              (a, b) => a.orden - b.orden,
            );
            const active = etapas.find(
              (e) => e.estado === "PENDIENTE" || e.estado === "EN_REVISION",
            );
            const activeLabel = active ? active.nombre : "Completado";
            const completadas = etapas.filter(
              (e) => e.estado === "APROBADA" || e.estado === "OMITIDA",
            ).length;
            const total = etapas.length;
            const porcentaje = total === 0 ? 0 : (completadas / total) * 100;

            return (
              <TableRow
                key={proceso.id}
                className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}
              >
                <TableCell className="py-4 px-4 font-medium">
                  {proceso.codigo}
                </TableCell>
                <TableCell className="py-4 px-4">
                  <span
                    className={
                      active
                        ? styles.etapaBadgePending
                        : styles.etapaBadgeDone
                    }
                  >
                    {activeLabel}
                  </span>
                </TableCell>
                <TableCell className="py-4 px-4">
                  <div className={styles.progressWrapper}>
                    <div className={styles.progressTrack}>
                      <div
                        className={styles.progressFill}
                        style={{ width: `${porcentaje}%` }}
                      />
                    </div>
                    <span className={styles.progressLabel}>{`${completadas}/${total}`}</span>
                  </div>
                </TableCell>
                <TableCell className="py-4 px-4">
                  <Button
                    className={styles.verDetalleButton}
                    onClick={() => {
                      window.location.href = `/procesos/${proceso.id}`;
                    }}
                  >
                    <Eye className={styles.verDetalleIcon} />
                    Ver detalle
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      <SubirDocumentoModal
        isOpen={celdaSeleccionada !== null}
        title="Subir documento"
        etapaNombre={celdaSeleccionada?.nombreEtapa}
        onClose={closeModal}
        onUpload={handleUpload}
      />

      <VerDocumentosModal
        isOpen={docsModal !== null}
        onClose={() => setDocsModal(null)}
        documentos={docsModal?.documentos ?? []}
        procesoId={docsModal?.procesoId}
        etapaId={docsModal?.etapaId}
        puedeResubir={docsModal?.puedeResubir}
        onResubirSuccess={() => {
          setDocsModal(null);
          onRefetch();
        }}
      />
    </div>
  );
};

export default ProcesosTable;
