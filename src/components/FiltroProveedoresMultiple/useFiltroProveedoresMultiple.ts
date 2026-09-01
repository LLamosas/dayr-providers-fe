import { useEffect, useRef, useState } from "react";
import useProveedoresList from "../../hooks/useProveedoresList";
import type { Proveedor } from "../../types";

interface Params {
  value: Proveedor[];
  onChange: (proveedores: Proveedor[]) => void;
}

const MIN_CHARS = 2;
const MAX_RESULTS = 8;

export default function useFiltroProveedoresMultiple({ value, onChange }: Params) {
  const { proveedores, loading: loadingProveedores } = useProveedoresList();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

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
  const seleccionadosIds = new Set(value.map((p) => p.id));

  // Busca por razón social O RUC; ya seleccionados no vuelven a aparecer.
  const matches =
    trimmedQuery.length >= MIN_CHARS
      ? proveedores
          .filter((p) => !seleccionadosIds.has(p.id))
          .filter(
            (p) =>
              p.razonSocial.toLowerCase().includes(trimmedQuery.toLowerCase()) ||
              p.ruc.includes(trimmedQuery),
          )
          .slice(0, MAX_RESULTS)
      : [];

  const handleQueryChange = (text: string) => {
    setQuery(text);
    setOpen(true);
  };

  const handleFocus = () => setOpen(true);

  const handleSelect = (proveedor: Proveedor) => {
    onChange([...value, proveedor]);
    setQuery("");
    setOpen(false);
  };

  const handleRemove = (proveedorId: string) => {
    onChange(value.filter((p) => p.id !== proveedorId));
  };

  return {
    containerRef,
    loadingProveedores,
    query,
    trimmedQuery,
    open,
    matches,
    handleQueryChange,
    handleFocus,
    handleSelect,
    handleRemove,
  };
}
