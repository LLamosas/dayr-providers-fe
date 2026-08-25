import React from "react";
import useProcesoDetalle from "./useProcesoDetalle";
import { styles, estadoVisual, estadoVisualFallback } from "./styles";
import { Button } from "@/components/ui/button";
import PageContainer from "../PageContainer";
import SubirDocumentoModal from "../SubirDocumentoModal";
import api from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import type { EtapaProceso } from "../../types";
import { useNavigate } from "react-router-dom";
import { puedeResubirDocumento } from "../../lib/procesos";

interface Props {
  id: string;
  modoAdmin?: boolean;
}

const ProcesoDetalle: React.FC<Props> = ({ id, modoAdmin = false }) => {
  const { proceso, loading, refetch, descargarDocumento } = useProcesoDetalle({
    id,
    modoAdmin,
  });
  const [uploadTarget, setUploadTarget] = React.useState<EtapaProceso | null>(
    null,
  );
  const [corregirTarget, setCorregirTarget] =
    React.useState<EtapaProceso | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  if (loading) return <div>Loading...</div>;
  if (!proceso) return <div>Proceso no encontrado</div>;

  const etapas = [...proceso.etapas].sort((a, b) => a.orden - b.orden);
  const completadas = etapas.filter((e) => e.estado === "APROBADA").length;
  const total = etapas.length;
  const porcentaje = total === 0 ? 0 : (completadas / total) * 100;
  const todasCompletas = total > 0 && completadas === total;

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
          const bloqueada = etapa.estado === "BLOQUEADA";

          const puedeSubir =
            etapa.estado === "PENDIENTE" &&
            ((etapa.actor === "PROVEEDOR" && user?.rol === "PROVEEDOR") ||
              (etapa.actor === "EMPRESA" && user?.rol === "ADMIN"));

          const puedeCorregir =
            puedeResubirDocumento(etapa, etapas) &&
            ((etapa.actor === "PROVEEDOR" && user?.rol === "PROVEEDOR") ||
              (etapa.actor === "EMPRESA" && user?.rol === "ADMIN"));

          return (
            <div
              key={etapa.etapaId}
              className={`${styles.etapaCard} ${visual.border} ${
                bloqueada ? styles.etapaCardBloqueada : ""
              }`}
            >
              <div className={styles.etapaHeader}>
                <div className="flex items-center gap-3">
                  <span className={styles.etapaName}>{etapa.nombre}</span>
                  <span className={`${styles.badgeBase} ${visual.badge}`}>
                    {visual.label}
                  </span>
                </div>
                {puedeSubir && (
                  <Button
                    className={styles.subirButton}
                    onClick={() => setUploadTarget(etapa)}
                  >
                    Subir documento
                  </Button>
                )}
              </div>

              {etapa.documentos && etapa.documentos.length > 0 && (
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
                              `${import.meta.env.VITE_API_URL ?? "http://localhost:3001"}/documentos/${d.id}/descarga`,
                              d.nombreOriginal ?? "documento",
                            )
                          }
                        >
                          Descargar
                        </Button>
                        {puedeCorregir && (
                          <Button
                            variant="outline"
                            className={styles.corregirButton}
                            onClick={() => setCorregirTarget(etapa)}
                          >
                            Corregir
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <SubirDocumentoModal
        isOpen={uploadTarget !== null}
        title="Subir documento"
        etapaNombre={uploadTarget?.nombre}
        onClose={() => setUploadTarget(null)}
        onUpload={async (file) => {
          if (!uploadTarget) return;
          const form = new FormData();
          form.append("file", file);
          const path = modoAdmin
            ? `/admin/procesos/${proceso.id}/etapas/${uploadTarget.etapaId}/documentos`
            : `/procesos/${proceso.id}/etapas/${uploadTarget.etapaId}/documentos`;
          await api.post(path, form);
          setUploadTarget(null);
          refetch();
        }}
      />

      <SubirDocumentoModal
        isOpen={corregirTarget !== null}
        title="Corregir documento"
        etapaNombre={corregirTarget?.nombre}
        documentoActualNombre={corregirTarget?.documentos?.[0]?.nombreOriginal}
        onClose={() => setCorregirTarget(null)}
        onUpload={async (file) => {
          if (!corregirTarget) return;
          const form = new FormData();
          form.append("file", file);
          const basePath = modoAdmin ? "/admin/procesos" : "/procesos";
          await api.post(
            `${basePath}/${proceso.id}/etapas/${corregirTarget.etapaId}/documentos/resubir`,
            form,
          );
          setCorregirTarget(null);
          refetch();
        }}
      />
    </PageContainer>
  );
};

export default ProcesoDetalle;
