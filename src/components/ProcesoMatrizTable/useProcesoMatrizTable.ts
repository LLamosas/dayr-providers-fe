import { useState } from "react";
import api from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { actorPermiteRol, puedeResubirDocumento } from "../../lib/procesos";
import useAdminProcesosTable from "../AdminProcesosTable/useAdminProcesosTable";
import type { DocumentoSlot, EtapaProceso, ProcesoAdmin } from "../../types";

interface Params {
  procesos: ProcesoAdmin[];
  onRefetch: () => void;
}

interface EtapaTarget {
  procesoId: string;
  etapa: EtapaProceso;
  slot: DocumentoSlot | null;
}

interface DocsModalState {
  procesoId: string;
  etapa: EtapaProceso;
}

export default function useProcesoMatrizTable({ procesos, onRefetch }: Params) {
  const { user } = useAuth();
  // Reutiliza las columnas (etapas del primer proceso) y el flujo de
  // finalizar ya implementados en la tabla resumen, sin duplicarlos.
  const { columnas, handleFinalize, finalizingId } = useAdminProcesosTable({
    procesos,
    onRefetch,
  });

  const [docsModal, setDocsModal] = useState<DocsModalState | null>(null);
  const [subirTarget, setSubirTarget] = useState<EtapaTarget | null>(null);
  const [corregirTarget, setCorregirTarget] = useState<EtapaTarget | null>(
    null,
  );

  const puedeVerDocumentos = (etapa: EtapaProceso) =>
    etapa.documentos.length > 0 ||
    etapa.documentoSlots.some((slot) => slot.documentos.length > 0);

  const puedeSubirDocumento = (etapa: EtapaProceso) =>
    etapa.estado === "PENDIENTE" && actorPermiteRol(etapa.actor, user?.rol);

  const puedeCorregirDocumento = (etapa: EtapaProceso, etapas: EtapaProceso[]) =>
    puedeResubirDocumento(etapa, etapas);

  const openDocsModal = (procesoId: string, etapa: EtapaProceso) =>
    setDocsModal({ procesoId, etapa });

  const closeDocsModal = () => setDocsModal(null);

  const openSubirTarget = (procesoId: string, etapa: EtapaProceso) => {
    const slotVacio = etapa.documentoSlots.find(
      (slot) => slot.documentos.length === 0,
    );
    setSubirTarget({ procesoId, etapa, slot: slotVacio ?? null });
  };

  const closeSubirTarget = () => setSubirTarget(null);

  const openCorregirTarget = (procesoId: string, etapa: EtapaProceso) => {
    const slotConDocumento = etapa.documentoSlots.find(
      (slot) => slot.documentos.length > 0,
    );
    setCorregirTarget({ procesoId, etapa, slot: slotConDocumento ?? null });
  };

  const closeCorregirTarget = () => setCorregirTarget(null);

  const handleSubirUpload = async (file: File) => {
    if (!subirTarget) return;
    const form = new FormData();
    form.append("file", file);
    if (subirTarget.slot) form.append("slotSlug", subirTarget.slot.slug);
    await api.post(
      `/admin/procesos/${subirTarget.procesoId}/etapas/${subirTarget.etapa.etapaId}/documentos`,
      form,
    );
    setSubirTarget(null);
    onRefetch();
  };

  const handleCorregirUpload = async (file: File) => {
    if (!corregirTarget) return;
    const form = new FormData();
    form.append("file", file);
    if (corregirTarget.slot) form.append("slotSlug", corregirTarget.slot.slug);
    await api.post(
      `/admin/procesos/${corregirTarget.procesoId}/etapas/${corregirTarget.etapa.etapaId}/documentos/resubir`,
      form,
    );
    setCorregirTarget(null);
    onRefetch();
  };

  return {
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
  };
}
