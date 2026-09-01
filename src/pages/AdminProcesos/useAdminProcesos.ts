import { useCallback, useEffect, useState } from "react";
import api from "../../api/client";
import type { EstadoProcesoFiltro, ProcesoAdmin, Proveedor } from "../../types";
import usePolling from "../../hooks/usePolling";

const POLL_INTERVAL_MS = 12000;

export default function useAdminProcesos() {
  const [procesos, setProcesos] = useState<ProcesoAdmin[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [proveedor, setProveedor] = useState<Proveedor | null>(null);
  const [estado, setEstado] = useState<EstadoProcesoFiltro>("pendientes");

  const fetchProcesos = useCallback(
    async (opts?: { silent?: boolean }) => {
      const silent = opts?.silent ?? false;
      if (silent) setRefreshing(true);
      else setLoading(true);
      try {
        const { data } = await api.get<ProcesoAdmin[]>("/admin/procesos", {
          params: {
            ...(proveedor ? { proveedorId: proveedor.id } : {}),
            estado,
          },
        });
        setProcesos(data);
      } finally {
        if (silent) setRefreshing(false);
        else setLoading(false);
      }
    },
    [proveedor, estado],
  );

  useEffect(() => {
    // Fetch-on-mount / on-filter-change estándar; ver nota equivalente en
    // pages/Procesos/useProcesos.ts.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProcesos();
  }, [fetchProcesos]);

  usePolling(() => fetchProcesos({ silent: true }), POLL_INTERVAL_MS);

  return {
    procesos,
    loading,
    refreshing,
    fetchProcesos,
    proveedor,
    setProveedor,
    estado,
    setEstado,
  };
}
