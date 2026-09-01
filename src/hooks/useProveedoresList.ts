import { useEffect, useState } from "react";
import api from "../api/client";
import type { Proveedor } from "../types";

// Lista completa de proveedores (para buscadores/filtros locales) — compartida
// entre FiltroProveedor (single) y FiltroProveedoresMultiple (chips) para no
// duplicar el fetch.
export default function useProveedoresList() {
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    const fetchProveedores = async () => {
      setLoading(true);
      try {
        const { data } = await api.get<Proveedor[]>("/admin/proveedores");
        if (mounted) setProveedores(data);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchProveedores();
    return () => {
      mounted = false;
    };
  }, []);

  return { proveedores, loading };
}
