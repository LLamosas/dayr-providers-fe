import React from "react";
import { CircleCheck, Eye, Pencil, Upload } from "lucide-react";
import { styles } from "./styles";
import { styles as tableStyles } from "../AdminProcesosTable/styles";
import {
  styles as detalleStyles,
  estadoVisual,
  estadoVisualFallback,
} from "../ProcesoDetalle/styles";
import useProcesoMatrizTable from "./useProcesoMatrizTable";
import SubirDocumentoModal from "../SubirDocumentoModal";
import VerDocumentosModal from "../VerDocumentosModal";
import ConfirmDialog from "../ConfirmDialog";
import { puedeFinalizarProceso } from "../../lib/procesos";
import type { ProcesoAdmin } from "../../types";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

interface Props {
  procesos: ProcesoAdmin[];
  onRefetch: () => void;
}

const ProcesoMatrizTable: React.FC<Props> = ({ procesos, onRefetch }) => {
  const {
    columnas,
    handleFinalize,
    finalizingId,
    docsModal,
    openDocsModal,
    closeDocsModal,
    subirTarget,
    openSubirTarget,
    closeSubirTarget,
    handleSubirUpload,
    corregirTarget,
    openCorregirTarget,
    closeCorregirTarget,
    handleCorregirUpload,
    puedeVerDocumentos,
    puedeSubirDocumento,
    puedeCorregirDocumento,
  } = useProcesoMatrizTable({ procesos, onRefetch });

  const [finalizeTarget, setFinalizeTarget] = React.useState<string | null>(
    null,
  );

  const nombreConSlot = (etapa: { nombre: string }, slot: { nombre: string } | null) =>
    slot ? `${etapa.nombre} · ${slot.nombre}` : etapa.nombre;

  const docsModalDocumentos = docsModal
    ? docsModal.etapa.documentoSlots.length > 0
      ? docsModal.etapa.documentoSlots.flatMap((slot) => slot.documentos)
      : docsModal.etapa.documentos
    : [];

  if (procesos.length === 0)
    return <p className={styles.empty}>No hay procesos para mostrar.</p>;

  return (
    <div className={tableStyles.wrapper}>
      <Table className="shadow-sm bg-white">
        <TableHeader>
          <TableRow className={tableStyles.headerRow}>
            <TableHead className={tableStyles.th}>Código</TableHead>
            {columnas.map((columna) => (
              <TableHead key={columna.slug} className={tableStyles.th}>
                {columna.nombre}
              </TableHead>
            ))}
            <TableHead className={tableStyles.th}>Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {procesos.map((proceso, idx) => {
            const todasAprobadas = puedeFinalizarProceso(proceso.etapas);
            const pendientes = proceso.etapas.filter(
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
                <TableCell className={styles.codigoCell}>
                  {proceso.codigo}
                </TableCell>
                {columnas.map((columna) => {
                  const etapa = proceso.etapas.find(
                    (e) => e.slug === columna.slug,
                  );
                  if (!etapa) return <TableCell key={columna.slug} />;

                  const visual = estadoVisual[etapa.estado] ?? {
                    ...estadoVisualFallback,
                    label: etapa.estado,
                  };

                  return (
                    <TableCell key={columna.slug}>
                      <div className={styles.etapaCellContent}>
                        <span
                          className={`${detalleStyles.badgeBase} ${visual.badge}`}
                        >
                          {visual.label}
                        </span>
                        <div className={styles.iconRow}>
                          {puedeVerDocumentos(etapa) && (
                            <button
                              type="button"
                              className={styles.iconButton}
                              onClick={() => openDocsModal(proceso.id, etapa)}
                            >
                              <span
                                title="Ver documento"
                                className={styles.iconTooltip}
                              >
                                <Eye className={styles.verIcon} />
                              </span>
                            </button>
                          )}
                          {puedeCorregirDocumento(etapa, proceso.etapas) && (
                            <button
                              type="button"
                              className={styles.iconButton}
                              onClick={() =>
                                openCorregirTarget(proceso.id, etapa)
                              }
                            >
                              <span
                                title="Corregir documento"
                                className={styles.iconTooltip}
                              >
                                <Pencil className={styles.corregirIcon} />
                              </span>
                            </button>
                          )}
                          {puedeSubirDocumento(etapa) && (
                            <button
                              type="button"
                              className={styles.iconButton}
                              onClick={() =>
                                openSubirTarget(proceso.id, etapa)
                              }
                            >
                              <span
                                title="Subir documento"
                                className={styles.iconTooltip}
                              >
                                <Upload className={styles.subirIcon} />
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    </TableCell>
                  );
                })}
                <TableCell>
                  {!proceso.finalizado && (
                    <Button
                      className={
                        todasAprobadas
                          ? tableStyles.finalizarEnabled
                          : tableStyles.finalizarDisabled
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
                      <CircleCheck className={tableStyles.finalizarIcon} />
                      {finalizingId === proceso.id
                        ? "Finalizando..."
                        : "Finalizar"}
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      <VerDocumentosModal
        isOpen={docsModal !== null}
        onClose={closeDocsModal}
        documentos={docsModalDocumentos}
        procesoId={docsModal?.procesoId}
        etapaId={docsModal?.etapa.etapaId}
        isAdmin
      />

      <SubirDocumentoModal
        isOpen={subirTarget !== null}
        title="Subir documento"
        etapaNombre={
          subirTarget
            ? nombreConSlot(subirTarget.etapa, subirTarget.slot)
            : undefined
        }
        onClose={closeSubirTarget}
        onUpload={handleSubirUpload}
      />

      <SubirDocumentoModal
        isOpen={corregirTarget !== null}
        title="Corregir documento"
        etapaNombre={
          corregirTarget
            ? nombreConSlot(corregirTarget.etapa, corregirTarget.slot)
            : undefined
        }
        documentoActualNombre={
          corregirTarget
            ? (corregirTarget.slot
                ? corregirTarget.slot.documentos[0]?.nombreOriginal
                : corregirTarget.etapa.documentos[0]?.nombreOriginal)
            : undefined
        }
        onClose={closeCorregirTarget}
        onUpload={handleCorregirUpload}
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

export default ProcesoMatrizTable;
