import React from "react";
import { Eye, CircleCheck } from "lucide-react";
import { styles } from "./styles";
import useAdminProcesosTable from "./useAdminProcesosTable";
import SubirDocumentoModal from "../SubirDocumentoModal";
import RechazarEtapaModal from "../RechazarEtapaModal";
import ConfirmDialog from "../ConfirmDialog";
import VerDocumentosModal from "../VerDocumentosModal";
import type {
  ProcesoAdmin,
  DocumentoEtapa,
  EstadoProcesoFiltro,
  Proveedor,
} from "../../types";
import { puedeFinalizarProceso } from "../../lib/procesos";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

const COLUMN_COUNT = 5;

// Adapta el texto de estado vacío a la tab de estado y a los proveedores
// filtrados (uno, varios, o ninguno).
function getEmptyMessage(
  estado: EstadoProcesoFiltro,
  proveedoresFiltrados?: Proveedor[],
): string {
  const count = proveedoresFiltrados?.length ?? 0;

  if (count === 1) {
    const nombre = proveedoresFiltrados![0].razonSocial;
    if (estado === "finalizados") return `${nombre} no tiene procesos finalizados.`;
    if (estado === "pendientes") return `${nombre} no tiene procesos pendientes.`;
    return `${nombre} no tiene procesos registrados todavía.`;
  }
  if (count > 1) {
    if (estado === "finalizados")
      return "Los proveedores seleccionados no tienen procesos finalizados.";
    if (estado === "pendientes")
      return "Los proveedores seleccionados no tienen procesos pendientes.";
    return "Los proveedores seleccionados no tienen procesos registrados todavía.";
  }
  if (estado === "finalizados") return "No hay procesos finalizados todavía.";
  if (estado === "pendientes") return "No hay procesos pendientes.";
  return "No hay procesos.";
}

interface Props {
  procesos: ProcesoAdmin[];
  onRefetch: () => void;
  proveedoresFiltrados?: Proveedor[];
  estado: EstadoProcesoFiltro;
}

const AdminProcesosTable: React.FC<Props> = ({
  procesos,
  onRefetch,
  proveedoresFiltrados,
  estado,
}) => {
  const {
    celdaSeleccionada,
    closeUploadModal,
    handleUpload,
    rejectState,
    closeRejectModal,
    handleFinalize,
    handleRejectConfirm,
    finalizingId,
  } = useAdminProcesosTable({ procesos, onRefetch });

  const [finalizeTarget, setFinalizeTarget] = React.useState<string | null>(
    null,
  );

  const [docsModal, setDocsModal] = React.useState<{
    procesoId: string;
    etapaId: string;
    documentos: DocumentoEtapa[];
    puedeResubir: boolean;
  } | null>(null);

  const hayProveedoresFiltrados = (proveedoresFiltrados?.length ?? 0) > 0;

  if (procesos.length === 0 && !hayProveedoresFiltrados)
    return <p className={styles.empty}>{getEmptyMessage(estado)}</p>;

  return (
    <div className={styles.wrapper}>
      <Table className="shadow-sm bg-white">
        <TableHeader>
          <TableRow className={styles.headerRow}>
            <TableHead className={styles.th}>Proveedor</TableHead>
            <TableHead className={styles.th}>Código</TableHead>
            <TableHead className={styles.th}>Etapa actual</TableHead>
            <TableHead className={styles.th}>Progreso</TableHead>
            <TableHead className={styles.th}>Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {procesos.length === 0 && hayProveedoresFiltrados ? (
            <TableRow>
              <TableCell colSpan={COLUMN_COUNT} className={styles.emptyFiltered}>
                {getEmptyMessage(estado, proveedoresFiltrados)}
              </TableCell>
            </TableRow>
          ) : (
            procesos.map((proceso, idx) => {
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
              const todasAprobadas = puedeFinalizarProceso(etapas);
              const pendientes = etapas.filter(
                (e) =>
                  e.estado === "BLOQUEADA" ||
                  e.estado === "PENDIENTE" ||
                  e.estado === "EN_REVISION",
              ).length;

              return (
                <TableRow
                  key={proceso.id}
                  className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}
                >
                  <TableCell className="py-4 px-4">
                    {proceso.proveedor.razonSocial}
                  </TableCell>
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
                  <TableCell className="py-4 px-4 flex gap-2">
                    <Button
                      className={styles.verDetalleButton}
                      onClick={() => {
                        window.location.href = `/admin/procesos/${proceso.id}`;
                      }}
                    >
                      <Eye className={styles.verDetalleIcon} />
                      Ver detalle
                    </Button>
                    {!proceso.finalizado && (
                      <Button
                        className={
                          todasAprobadas
                            ? styles.finalizarEnabled
                            : styles.finalizarDisabled
                        }
                        onClick={() => setFinalizeTarget(proceso.id)}
                        disabled={
                          !todasAprobadas || finalizingId === proceso.id
                        }
                        title={
                          todasAprobadas
                            ? undefined
                            : `Faltan ${pendientes} etapa${pendientes === 1 ? "" : "s"} por completar`
                        }
                      >
                        <CircleCheck className={styles.finalizarIcon} />
                        {finalizingId === proceso.id
                          ? "Finalizando..."
                          : "Finalizar"}
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>

      <SubirDocumentoModal
        isOpen={celdaSeleccionada !== null}
        title="Subir documento"
        etapaNombre={celdaSeleccionada?.nombreEtapa}
        onClose={closeUploadModal}
        onUpload={handleUpload}
      />

      <RechazarEtapaModal
        isOpen={rejectState !== null}
        onClose={closeRejectModal}
        onConfirm={handleRejectConfirm}
      />

      <VerDocumentosModal
        isOpen={docsModal !== null}
        onClose={() => setDocsModal(null)}
        documentos={docsModal?.documentos ?? []}
        procesoId={docsModal?.procesoId}
        etapaId={docsModal?.etapaId}
        puedeResubir={docsModal?.puedeResubir}
        isAdmin
        onResubirSuccess={() => {
          setDocsModal(null);
          onRefetch();
        }}
      />

      <ConfirmDialog
        isOpen={finalizeTarget !== null}
        title="Finalizar proceso"
        message="¿Confirma que desea finalizar este proceso? Esta acción no se puede deshacer."
        confirmLabel="Finalizar"
        onClose={() => setFinalizeTarget(null)}
        onConfirm={async () => {
          if (!finalizeTarget) return;
          await handleFinalize(finalizeTarget);
        }}
      />
    </div>
  );
};

export default AdminProcesosTable;
