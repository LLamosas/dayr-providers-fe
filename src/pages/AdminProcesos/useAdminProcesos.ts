import { useCallback, useEffect, useState } from "react";
import api from "../../api/client";
import type { EstadoProcesoFiltro, ProcesoAdmin, Proveedor } from "../../types";
import usePolling from "../../hooks/usePolling";

const POLL_INTERVAL_MS = 12000;

export default function useAdminProcesos() {
  const [procesos, setProcesos] = useState<ProcesoAdmin[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [estado, setEstado] = useState<EstadoProcesoFiltro>("pendientes");
  const [fechaDesde, setFechaDesde] = useState("");
  const [fechaHasta, setFechaHasta] = useState("");

  const fetchProcesos = useCallback(
    async (opts?: { silent?: boolean }) => {
      const silent = opts?.silent ?? false;
      if (silent) setRefreshing(true);
      else setLoading(true);
      try {
        const { data } = await api.get<ProcesoAdmin[]>("/admin/procesos", {
          params: {
            ...(proveedores.length > 0
              ? { proveedorIds: proveedores.map((p) => p.id).join(",") }
              : {}),
            estado,
            ...(fechaDesde ? { fechaDesde } : {}),
            ...(fechaHasta ? { fechaHasta } : {}),
          },
        });
        setProcesos(data);
      } finally {
        if (silent) setRefreshing(false);
        else setLoading(false);
      }
    },
    [proveedores, estado, fechaDesde, fechaHasta],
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
    proveedores,
    setProveedores,
    estado,
    setEstado,
    fechaDesde,
    setFechaDesde,
    fechaHasta,
    setFechaHasta,
  };
}
