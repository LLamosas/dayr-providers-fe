import { useCallback, useEffect, useState } from "react";
import api from "../../api/client";
import type { EstadoProcesoFiltro, ProcesoAdmin, Proveedor } from "../../types";

export default function useAdminProcesos() {
  const [procesos, setProcesos] = useState<ProcesoAdmin[]>([]);
  const [loading, setLoading] = useState(false);
  const [proveedor, setProveedor] = useState<Proveedor | null>(null);
  const [estado, setEstado] = useState<EstadoProcesoFiltro>("pendientes");

  const fetchProcesos = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get<ProcesoAdmin[]>("/admin/procesos", {
        params: {
          ...(proveedor ? { proveedorId: proveedor.id } : {}),
          estado,
        },
      });
      setProcesos(data);
    } finally {
      setLoading(false);
    }
  }, [proveedor, estado]);

  useEffect(() => {
    // Fetch-on-mount / on-filter-change estándar; ver nota equivalente en
    // pages/Procesos/useProcesos.ts.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProcesos();
  }, [fetchProcesos]);

  return { procesos, loading, fetchProcesos, proveedor, setProveedor, estado, setEstado };
}
