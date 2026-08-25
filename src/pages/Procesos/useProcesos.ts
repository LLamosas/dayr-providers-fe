import { useCallback, useEffect, useState } from "react";
import api from "../../api/client";
import type { Proceso } from "../../types";

export default function useProcesos() {
  const [procesos, setProcesos] = useState<Proceso[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProcesos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get<Proceso[]>("/procesos");
      setProcesos(data);
    } catch {
      setError("No se pudieron cargar los procesos. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Fetch-on-mount estándar; requeriría una librería de data-fetching
    // (React Query/SWR) para satisfacer esta regla sin ese patrón.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProcesos();
  }, [fetchProcesos]);

  return { procesos, loading, error, refetch: fetchProcesos };
}
