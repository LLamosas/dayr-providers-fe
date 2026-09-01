import { useCallback, useEffect, useState } from "react";
import api from "../../api/client";
import type { EstadoProcesoFiltro, Proceso } from "../../types";
import usePolling from "../../hooks/usePolling";

const POLL_INTERVAL_MS = 12000;

export default function useProcesos() {
  const [procesos, setProcesos] = useState<Proceso[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [estado, setEstado] = useState<EstadoProcesoFiltro>("pendientes");

  const fetchProcesos = useCallback(
    async (opts?: { silent?: boolean }) => {
      const silent = opts?.silent ?? false;
      if (silent) setRefreshing(true);
      else setLoading(true);
      if (!silent) setError(null);
      try {
        const { data } = await api.get<Proceso[]>("/procesos", {
          params: { estado },
        });
        setProcesos(data);
      } catch {
        // Un refresco silencioso fallido no debe tapar la lista ya cargada
        // con un mensaje de error; solo se reporta en la carga en primer plano.
        if (!silent) {
          setError("No se pudieron cargar los procesos. Intenta de nuevo.");
        }
      } finally {
        if (silent) setRefreshing(false);
        else setLoading(false);
      }
    },
    [estado],
  );

  useEffect(() => {
    // Fetch-on-mount estándar; requeriría una librería de data-fetching
    // (React Query/SWR) para satisfacer esta regla sin ese patrón.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProcesos();
  }, [fetchProcesos]);

  usePolling(() => fetchProcesos({ silent: true }), POLL_INTERVAL_MS);

  return {
    procesos,
    loading,
    refreshing,
    error,
    estado,
    setEstado,
    refetch: fetchProcesos,
  };
}
