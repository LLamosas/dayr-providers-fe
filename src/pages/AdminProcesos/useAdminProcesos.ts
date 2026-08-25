import { useCallback, useEffect, useState } from "react";
import api from "../../api/client";
import type { ProcesoAdmin, Proveedor } from "../../types";

export default function useAdminProcesos() {
  const [procesos, setProcesos] = useState<ProcesoAdmin[]>([]);
  const [loading, setLoading] = useState(false);
  const [proveedor, setProveedor] = useState<Proveedor | null>(null);

  const fetchProcesos = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get<ProcesoAdmin[]>("/admin/procesos", {
        params: proveedor ? { proveedorId: proveedor.id } : undefined,
      });
      setProcesos(data);
    } finally {
      setLoading(false);
    }
  }, [proveedor]);

  useEffect(() => {
    // Fetch-on-mount / on-filter-change estándar; ver nota equivalente en
    // pages/Procesos/useProcesos.ts.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProcesos();
  }, [fetchProcesos]);

  return { procesos, loading, fetchProcesos, proveedor, setProveedor };
}
