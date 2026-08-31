import { useCallback, useEffect, useState } from "react";
import api from "../../api/client";
import type { Proceso, ProcesoAdmin } from "../../types";

interface Params {
  id: string;
  modoAdmin?: boolean;
}

export default function useProcesoDetalle({ id, modoAdmin = false }: Params) {
  const [proceso, setProceso] = useState<Proceso | ProcesoAdmin | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProceso = useCallback(async () => {
    setLoading(true);
    try {
      // Try dedicated endpoint first
      const path = modoAdmin ? `/admin/procesos/${id}` : `/procesos/${id}`;
      try {
        const { data } = await api.get(path);
        setProceso(data);
        return;
      } catch (err) {
        // Fall back to listing endpoint and filter client-side
      }

      // El listado por defecto solo trae procesos activos (finalizado=false);
      // si no aparece ahí puede ser uno recién finalizado (ej. Nota de Pedido
      // rechazada), así que probamos también el histórico de finalizados
      // antes de darlo por no encontrado.
      const listPath = modoAdmin ? "/admin/procesos" : "/procesos";
      const { data: activos } = await api.get<(Proceso | ProcesoAdmin)[]>(
        listPath,
      );
      const encontrado = activos.find((p) => p.id === id);
      if (encontrado) {
        setProceso(encontrado);
        return;
      }

      const { data: finalizados } = await api.get<(Proceso | ProcesoAdmin)[]>(
        listPath,
        { params: { finalizados: true } },
      );
      setProceso(finalizados.find((p) => p.id === id) ?? null);
    } catch (err) {
      setProceso(null);
    } finally {
      setLoading(false);
    }
  }, [id, modoAdmin]);

  useEffect(() => {
    fetchProceso();
  }, [fetchProceso]);

  const descargarDocumento = useCallback(
    async (url: string, nombre: string) => {
      const token = localStorage.getItem("token");
      const res = await fetch(url, {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      if (!res.ok) throw new Error("Error descargando documento");
      const blob = await res.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = nombre;
      document.body.appendChild(a);
      a.click();
      a.remove();
    },
    [],
  );

  return { proceso, loading, refetch: fetchProceso, descargarDocumento };
}
