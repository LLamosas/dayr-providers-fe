import { useEffect, useRef, useState } from "react";
import api from "../../api/client";
import type { Proveedor } from "../../types";

interface Params {
  value: Proveedor | null;
  onChange: (proveedor: Proveedor | null) => void;
}

const MIN_CHARS = 2;
const MAX_RESULTS = 8;

export default function useFiltroProveedor({ value, onChange }: Params) {
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [loadingProveedores, setLoadingProveedores] = useState(false);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;
    const fetchProveedores = async () => {
      setLoadingProveedores(true);
      try {
        const { data } = await api.get<Proveedor[]>("/admin/proveedores");
        if (mounted) setProveedores(data);
      } finally {
        if (mounted) setLoadingProveedores(false);
      }
    };
    fetchProveedores();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const trimmedQuery = query.trim();

  const matches =
    trimmedQuery.length >= MIN_CHARS
      ? proveedores
          .filter((p) =>
            p.razonSocial.toLowerCase().includes(trimmedQuery.toLowerCase()),
          )
          .slice(0, MAX_RESULTS)
      : [];

  const handleQueryChange = (text: string) => {
    setQuery(text);
    setOpen(true);
  };

  const handleFocus = () => {
    if (!value) setOpen(true);
  };

  const handleSelect = (proveedor: Proveedor) => {
    onChange(proveedor);
    setQuery("");
    setOpen(false);
  };

  const handleClear = () => {
    onChange(null);
    setQuery("");
    setOpen(false);
  };

  return {
    containerRef,
    loadingProveedores,
    query,
    trimmedQuery,
    open,
    matches,
    showClear: value !== null || query.length > 0,
    handleQueryChange,
    handleFocus,
    handleSelect,
    handleClear,
  };
}
