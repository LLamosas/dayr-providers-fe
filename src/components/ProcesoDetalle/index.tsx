import React from "react";
import useProcesoDetalle from "./useProcesoDetalle";
import { styles, estadoVisual, estadoVisualFallback } from "./styles";
import { Button } from "@/components/ui/button";
import PageContainer from "../PageContainer";
import SubirDocumentoModal from "../SubirDocumentoModal";
import ConfirmDialog from "../ConfirmDialog";
import RechazarEtapaModal from "../RechazarEtapaModal";
import api from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import type { DocumentoSlot, EtapaProceso } from "../../types";
import { useNavigate } from "react-router-dom";
import { actorPermiteRol, puedeResubirDocumento } from "../../lib/procesos";

interface Props {
  id: string;
  modoAdmin?: boolean;
}

interface DocumentoActionTarget {
  etapa: EtapaProceso;
  slot: DocumentoSlot | null;
}

const ProcesoDetalle: React.FC<Props> = ({ id, modoAdmin = false }) => {
  const { proceso, loading, refetch, descargarDocumento } = useProcesoDetalle({
    id,
    modoAdmin,
  });
  const [uploadTarget, setUploadTarget] =
    React.useState<DocumentoActionTarget | null>(null);
  const [corregirTarget, setCorregirTarget] =
    React.useState<DocumentoActionTarget | null>(null);
  const [omitirTarget, setOmitirTarget] = React.useState<EtapaProceso | null>(
    null,
  );
  const [aceptarTarget, setAceptarTarget] =
    React.useState<EtapaProceso | null>(null);
  const [rechazarTarget, setRechazarTarget] =
    React.useState<EtapaProceso | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  if (loading) return <div>Loading...</div>;
  if (!proceso) return <div>Proceso no encontrado</div>;

  const etapas = [...proceso.etapas].sort((a, b) => a.orden - b.orden);
  const completadas = etapas.filter(
    (e) => e.estado === "APROBADA" || e.estado === "OMITIDA",
  ).length;
  const total = etapas.length;
  const porcentaje = total === 0 ? 0 : (completadas / total) * 100;
  const todasCompletas = total > 0 && completadas === total;

  const descargarUrl = (documentoId: string) =>
    `${import.meta.env.VITE_API_URL ?? "http://localhost:3001"}/documentos/${documentoId}/descarga`;

  const corregirDocumentoActual = corregirTarget?.slot
    ? corregirTarget.slot.documentos[0]?.nombreOriginal
    : corregirTarget?.etapa.documentos[0]?.nombreOriginal;

  const nombreConSlot = (target: DocumentoActionTarget | null) =>
    target
      ? target.slot
        ? `${target.etapa.nombre} · ${target.slot.nombre}`
        : target.etapa.nombre
      : undefined;

  return (
    <PageContainer>
      <div className={styles.header}>
        <div className="min-w-0 flex-1">
          <div className={styles.brandRow}>
            <span className={styles.brandBadge}>DAYR</span>
            <span className={styles.brandText}>Portal de proveedores</span>
          </div>
          <p className={styles.title}>{proceso.codigo}</p>
          {modoAdmin && (proceso as any).proveedor && (
            <p className={styles.subtitle}>
              {(proceso as any).proveedor.razonSocial}
            </p>
          )}
        </div>
        <Button
          variant="outline"
          className={styles.volverButton}
          onClick={() => navigate(-1)}
        >
          Volver
        </Button>
      </div>

      <div className={styles.progressCard}>
        <div className={styles.progressTrack}>
          <div
            className={styles.progressFill}
            style={{ width: `${porcentaje}%` }}
          />
        </div>
        <span className={styles.progressLabel}>
          {todasCompletas
            ? `${completadas}/${total} etapas · Completado`
            : `${completadas}/${total} etapas completadas`}
        </span>
      </div>

      <div className={styles.etapaList}>
        {etapas.map((etapa) => {
          const visual = estadoVisual[etapa.estado] ?? {
            ...estadoVisualFallback,
            label: etapa.estado,
          };
          const sinAccion =
            etapa.estado === "BLOQUEADA" || etapa.estado === "OMITIDA";
          const tieneSlots = etapa.documentoSlots.length > 0;

          const puedeActuar = actorPermiteRol(etapa.actor, user?.rol);
          const puedeCorregirEtapa = puedeResubirDocumento(etapa, etapas);

          const puedeSubirEtapa =
            !tieneSlots && etapa.estado === "PENDIENTE" && puedeActuar;
          const puedeCorregirFlat = !tieneSlots && puedeCorregirEtapa && puedeActuar;

          const puedeOmitir =
            modoAdmin &&
            etapa.omitible &&
            etapa.estado === "PENDIENTE" &&
            etapa.slug !== "ofrecimiento";

          const enRevisionNotaPedido =
            etapa.slug === "nota_pedido" && etapa.estado === "EN_REVISION";
          const puedeResponderNotaPedido =
            enRevisionNotaPedido && !modoAdmin && user?.rol === "PROVEEDOR";

          return (
            <div
              key={etapa.etapaId}
              className={`${styles.etapaCard} ${visual.border} ${
                sinAccion ? styles.etapaCardBloqueada : ""
              }`}
            >
              <div className={styles.etapaHeader}>
                <div className="flex items-center gap-3">
                  <span className={styles.etapaName}>{etapa.nombre}</span>
                  <span className={`${styles.badgeBase} ${visual.badge}`}>
                    {visual.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {puedeOmitir && (
                    <Button
                      variant="outline"
                      className={styles.omitirButton}
                      onClick={() => setOmitirTarget(etapa)}
                    >
                      Omitir esta etapa
                    </Button>
                  )}
                  {puedeResponderNotaPedido && (
                    <>
                      <Button
                        variant="outline"
                        className={styles.rechazarButton}
                        onClick={() => setRechazarTarget(etapa)}
                      >
                        Rechazar
                      </Button>
                      <Button
                        className={styles.aceptarButton}
                        onClick={() => setAceptarTarget(etapa)}
                      >
                        Aceptar
                      </Button>
                    </>
                  )}
                  {puedeSubirEtapa && (
                    <Button
                      className={styles.subirButton}
                      onClick={() =>
                        setUploadTarget({ etapa, slot: null })
                      }
                    >
                      Subir documento
                    </Button>
                  )}
                </div>
              </div>

              {enRevisionNotaPedido && !puedeResponderNotaPedido && (
                <p className={styles.enRevisionHint}>
                  Esperando respuesta del proveedor
                </p>
              )}

              {etapa.motivoRechazo && (
                <p className={styles.motivoRechazoText}>
                  {etapa.motivoRechazo}
                </p>
              )}

              {tieneSlots ? (
                <div className={styles.slotList}>
                  {etapa.documentoSlots.map((slot) => {
                    const doc = slot.documentos[0];
                    const puedeSubirSlot =
                      !doc &&
                      puedeActuar &&
                      (etapa.estado === "PENDIENTE" || puedeCorregirEtapa);
                    const puedeCorregirSlot =
                      !!doc && puedeActuar && puedeCorregirEtapa;

                    return (
                      <div key={slot.id} className={styles.slotRow}>
                        <div className={styles.slotInfo}>
                          <span className={styles.slotName}>
                            {slot.nombre}
                            {slot.obligatorio && (
                              <span className={styles.slotObligatorio}>
                                (obligatorio)
                              </span>
                            )}
                          </span>
                          {doc ? (
                            <div className={styles.slotDocDate}>
                              {doc.nombreOriginal} ·{" "}
                              {new Date(doc.createdAt).toLocaleDateString()}
                            </div>
                          ) : (
                            <div className={styles.slotEmptyHint}>
                              Sin documento
                            </div>
                          )}
                        </div>
                        <div className={styles.slotActions}>
                          {doc && (
                            <Button
                              variant="outline"
                              className={styles.slotDescargarButton}
                              onClick={() =>
                                descargarDocumento(
                                  descargarUrl(doc.id),
                                  doc.nombreOriginal ?? "documento",
                                )
                              }
                            >
                              Descargar
                            </Button>
                          )}
                          {puedeCorregirSlot && (
                            <Button
                              variant="outline"
                              className={styles.slotCorregirButton}
                              onClick={() =>
                                setCorregirTarget({ etapa, slot })
                              }
                            >
                              Corregir
                            </Button>
                          )}
                          {puedeSubirSlot && (
                            <Button
                              className={styles.slotSubirButton}
                              onClick={() =>
                                setUploadTarget({ etapa, slot })
                              }
                            >
                              Subir
                            </Button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                etapa.documentos &&
                etapa.documentos.length > 0 && (
                  <div className={styles.documentosList}>
                    {etapa.documentos.map((d: any) => (
                      <div key={d.id} className={styles.documentRow}>
                        <div>
                          <div className={styles.documentName}>
                            {d.nombreOriginal ?? d.name ?? "Documento"}
                          </div>
                          <div className={styles.documentDate}>
                            {new Date(d.createdAt).toLocaleString()}
                          </div>
                        </div>
                        <div className={styles.documentActions}>
                          <Button
                            variant="outline"
                            className={styles.descargarButton}
                            onClick={() =>
                              descargarDocumento(
                                descargarUrl(d.id),
                                d.nombreOriginal ?? "documento",
                              )
                            }
                          >
                            Descargar
                          </Button>
                          {puedeCorregirFlat && (
                            <Button
                              variant="outline"
                              className={styles.corregirButton}
                              onClick={() =>
                                setCorregirTarget({ etapa, slot: null })
                              }
                            >
                              Corregir
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )
              )}
            </div>
          );
        })}
      </div>

      <SubirDocumentoModal
        isOpen={uploadTarget !== null}
        title="Subir documento"
        etapaNombre={nombreConSlot(uploadTarget)}
        onClose={() => setUploadTarget(null)}
        onUpload={async (file) => {
          if (!uploadTarget) return;
          const form = new FormData();
          form.append("file", file);
          if (uploadTarget.slot) form.append("slotSlug", uploadTarget.slot.slug);
          const path = modoAdmin
            ? `/admin/procesos/${proceso.id}/etapas/${uploadTarget.etapa.etapaId}/documentos`
            : `/procesos/${proceso.id}/etapas/${uploadTarget.etapa.etapaId}/documentos`;
          await api.post(path, form);
          setUploadTarget(null);
          refetch();
        }}
      />

      <SubirDocumentoModal
        isOpen={corregirTarget !== null}
        title={corregirDocumentoActual ? "Corregir documento" : "Subir documento"}
        etapaNombre={nombreConSlot(corregirTarget)}
        documentoActualNombre={corregirDocumentoActual}
        onClose={() => setCorregirTarget(null)}
        onUpload={async (file) => {
          if (!corregirTarget) return;
          const form = new FormData();
          form.append("file", file);
          if (corregirTarget.slot)
            form.append("slotSlug", corregirTarget.slot.slug);
          const basePath = modoAdmin ? "/admin/procesos" : "/procesos";
          await api.post(
            `${basePath}/${proceso.id}/etapas/${corregirTarget.etapa.etapaId}/documentos/resubir`,
            form,
          );
          setCorregirTarget(null);
          refetch();
        }}
      />

      <ConfirmDialog
        isOpen={omitirTarget !== null}
        title="Omitir etapa"
        message={`¿Confirma que desea omitir "${omitirTarget?.nombre ?? ""}"? Esta acción no se puede deshacer.`}
        confirmLabel="Omitir"
        onClose={() => setOmitirTarget(null)}
        onConfirm={async () => {
          if (!omitirTarget) return;
          await api.post(
            `/admin/procesos/${proceso.id}/etapas/${omitirTarget.etapaId}/omitir`,
          );
          refetch();
        }}
      />

      <SubirDocumentoModal
        isOpen={aceptarTarget !== null}
        title="Aceptar Nota de Pedido"
        etapaNombre={aceptarTarget?.nombre}
        archivoOpcional
        opcionalHint="Adjuntar documento (opcional)"
        confirmLabel="Confirmar aceptación"
        onClose={() => setAceptarTarget(null)}
        onUpload={async (file) => {
          if (!aceptarTarget) return;
          const form = new FormData();
          form.append("file", file);
          await api.post(
            `/procesos/${proceso.id}/etapas/${aceptarTarget.etapaId}/aceptar`,
            form,
          );
          setAceptarTarget(null);
          refetch();
        }}
        onConfirmSinArchivo={async () => {
          if (!aceptarTarget) return;
          await api.post(
            `/procesos/${proceso.id}/etapas/${aceptarTarget.etapaId}/aceptar`,
          );
          setAceptarTarget(null);
          refetch();
        }}
      />

      <RechazarEtapaModal
        isOpen={rechazarTarget !== null}
        title="Rechazar Nota de Pedido"
        warning="El archivo que adjuntes se registrará como tu Ofrecimiento, y la Nota de Pedido quedará pendiente de una nueva revisión por parte de la empresa."
        requiereArchivo
        onClose={() => setRechazarTarget(null)}
        onConfirm={async (motivo, file) => {
          if (!rechazarTarget || !file) return;
          const form = new FormData();
          form.append("motivo", motivo);
          form.append("file", file);
          await api.post(
            `/procesos/${proceso.id}/etapas/${rechazarTarget.etapaId}/rechazar`,
            form,
          );
          setRechazarTarget(null);
          refetch();
        }}
      />
    </PageContainer>
  );
};

export default ProcesoDetalle;
