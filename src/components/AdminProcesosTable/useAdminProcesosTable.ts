import { useMemo, useState } from "react";
import api from "../../api/client";
import type { EtapaProceso, ProcesoAdmin } from "../../types";
import { useToast } from "../../context/ToastContext";

interface Params {
  procesos: ProcesoAdmin[];
  onRefetch: () => void;
}

interface CeldaSeleccionada {
  procesoId: string;
  etapaId: string;
  nombreEtapa: string;
}

interface RejectState {
  procesoId: string;
  etapaId: string;
}

export default function useAdminProcesosTable({ procesos, onRefetch }: Params) {
  const columnas = useMemo(() => {
    const primero = procesos[0];
    if (!primero) return [];
    return [...primero.etapas].sort((a, b) => a.orden - b.orden);
  }, [procesos]);

  const [celdaSeleccionada, setCeldaSeleccionada] =
    useState<CeldaSeleccionada | null>(null);
  const [rejectState, setRejectState] = useState<RejectState | null>(null);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [approvingId, setApprovingId] = useState<string | null>(null);
  const [finalizingId, setFinalizingId] = useState<string | null>(null);
  const toast = useToast();

  const isCeldaClickeable = (etapa: EtapaProceso) =>
    etapa.estado === "PENDIENTE" && etapa.actor === "EMPRESA";

  const handleCeldaClick = (procesoId: string, etapa: EtapaProceso) => {
    if (!isCeldaClickeable(etapa)) return;
    setCeldaSeleccionada({
      procesoId,
      etapaId: etapa.etapaId,
      nombreEtapa: etapa.nombre,
    });
  };

  const closeUploadModal = () => setCeldaSeleccionada(null);

  const handleUpload = async (file: File) => {
    if (!celdaSeleccionada) return;
    const formData = new FormData();
    formData.append("file", file);
    const id = `${celdaSeleccionada.procesoId}-${celdaSeleccionada.etapaId}`;
    try {
      setUploadingId(id);
      await api.post(
        `/admin/procesos/${celdaSeleccionada.procesoId}/etapas/${celdaSeleccionada.etapaId}/documentos`,
        formData,
      );
      toast.notify("Documento subido", "success");
      onRefetch();
    } catch (err) {
      toast.notify("Error subiendo documento", "error");
      throw err;
    } finally {
      setUploadingId(null);
    }
  };

  const handleApprove = async (procesoId: string, etapa: EtapaProceso) => {
    const id = `${procesoId}-${etapa.etapaId}`;
    try {
      setApprovingId(id);
      await api.post(
        `/admin/procesos/${procesoId}/etapas/${etapa.etapaId}/aprobar`,
      );
      toast.notify("Etapa aprobada", "success");
      onRefetch();
    } catch (err) {
      toast.notify("Error al aprobar", "error");
      throw err;
    } finally {
      setApprovingId(null);
    }
  };

  const openRejectModal = (procesoId: string, etapa: EtapaProceso) => {
    setRejectState({ procesoId, etapaId: etapa.etapaId });
  };

  const closeRejectModal = () => setRejectState(null);

  const handleRejectConfirm = async (motivo: string) => {
    if (!rejectState) return;
    try {
      await api.post(
        `/admin/procesos/${rejectState.procesoId}/etapas/${rejectState.etapaId}/rechazar`,
        { motivo },
      );
      toast.notify("Etapa rechazada", "success");
      setRejectState(null);
      onRefetch();
    } catch (err) {
      toast.notify("Error al rechazar etapa", "error");
      throw err;
    }
  };

  const handleFinalize = async (procesoId: string) => {
    try {
      setFinalizingId(procesoId);
      await api.patch(`/admin/procesos/${procesoId}/finalizar`);
      toast.notify("Proceso finalizado", "success");
      onRefetch();
    } catch (err) {
      toast.notify("Error al finalizar proceso", "error");
      throw err;
    } finally {
      setFinalizingId(null);
    }
  };

  return {
    columnas,
    celdaSeleccionada,
    isCeldaClickeable,
    handleCeldaClick,
    closeUploadModal,
    handleUpload,
    handleApprove,
    openRejectModal,
    rejectState,
    closeRejectModal,
    handleRejectConfirm,
    handleFinalize,
    uploadingId,
    approvingId,
    finalizingId,
  };
}
