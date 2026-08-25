import { useMemo, useState } from "react";
import api from "../../api/client";
import type { EtapaProceso, Proceso } from "../../types";

interface UseProcesosTableParams {
  procesos: Proceso[];
  onRefetch: () => void;
}

interface CeldaSeleccionada {
  procesoId: string;
  etapaId: string;
  nombreEtapa: string;
}

export default function useProcesosTable({
  procesos,
  onRefetch,
}: UseProcesosTableParams) {
  const columnas = useMemo(() => {
    const primero = procesos[0];
    if (!primero) return [];
    return [...primero.etapas].sort((a, b) => a.orden - b.orden);
  }, [procesos]);

  const [celdaSeleccionada, setCeldaSeleccionada] =
    useState<CeldaSeleccionada | null>(null);

  const isCeldaClickeable = (etapa: EtapaProceso) =>
    etapa.estado === "PENDIENTE" && etapa.actor === "PROVEEDOR";

  const handleCeldaClick = (procesoId: string, etapa: EtapaProceso) => {
    if (!isCeldaClickeable(etapa)) return;
    setCeldaSeleccionada({
      procesoId,
      etapaId: etapa.etapaId,
      nombreEtapa: etapa.nombre,
    });
  };

  const closeModal = () => setCeldaSeleccionada(null);

  const handleUpload = async (file: File) => {
    if (!celdaSeleccionada) return;
    const formData = new FormData();
    formData.append("file", file);
    await api.post(
      `/procesos/${celdaSeleccionada.procesoId}/etapas/${celdaSeleccionada.etapaId}/documentos`,
      formData,
    );
    onRefetch();
  };

  return {
    columnas,
    celdaSeleccionada,
    isCeldaClickeable,
    handleCeldaClick,
    closeModal,
    handleUpload,
  };
}
