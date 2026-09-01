import React from "react";
import { Search, X } from "lucide-react";
import { styles } from "./styles";
import useFiltroProveedoresMultiple from "./useFiltroProveedoresMultiple";
import type { Proveedor } from "../../types";

interface Props {
  value: Proveedor[];
  onChange: (proveedores: Proveedor[]) => void;
}

function highlightMatch(text: string, query: string) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span className={styles.optionMatch}>
        {text.slice(idx, idx + query.length)}
      </span>
      {text.slice(idx + query.length)}
    </>
  );
}

const FiltroProveedoresMultiple: React.FC<Props> = ({ value, onChange }) => {
  const {
    containerRef,
    query,
    trimmedQuery,
    open,
    matches,
    handleQueryChange,
    handleFocus,
    handleSelect,
    handleRemove,
  } = useFiltroProveedoresMultiple({ value, onChange });

  return (
    <div className={styles.container} ref={containerRef}>
      <div className="relative">
        <Search className={styles.searchIcon} />
        <input
          className={styles.input}
          type="text"
          placeholder="Buscar proveedor por razón social o RUC..."
          value={query}
          onChange={(e) => handleQueryChange(e.target.value)}
          onFocus={handleFocus}
        />

        {open && trimmedQuery.length >= 2 && (
          <div className={styles.dropdown}>
            {matches.length === 0 ? (
              <div className={styles.emptyOption}>Sin resultados</div>
            ) : (
              matches.map((p) => (
                <button
                  type="button"
                  key={p.id}
                  className={styles.option}
                  onClick={() => handleSelect(p)}
                >
                  {highlightMatch(p.razonSocial, trimmedQuery)}
                  <span className={styles.optionRuc}> · {p.ruc}</span>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {value.length > 0 && (
        <div className={styles.chipRow}>
          {value.map((p) => (
            <span key={p.id} className={styles.chip}>
              {p.razonSocial}
              <button
                type="button"
                className={styles.chipRemove}
                onClick={() => handleRemove(p.id)}
                aria-label={`Quitar ${p.razonSocial}`}
              >
                <X className="size-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default FiltroProveedoresMultiple;
