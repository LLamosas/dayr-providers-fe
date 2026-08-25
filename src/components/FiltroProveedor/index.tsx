import React from "react";
import { Search, X } from "lucide-react";
import { styles } from "./styles";
import useFiltroProveedor from "./useFiltroProveedor";
import type { Proveedor } from "../../types";

interface Props {
  value: Proveedor | null;
  onChange: (proveedor: Proveedor | null) => void;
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

const FiltroProveedor: React.FC<Props> = ({ value, onChange }) => {
  const {
    containerRef,
    query,
    trimmedQuery,
    open,
    matches,
    showClear,
    handleQueryChange,
    handleFocus,
    handleSelect,
    handleClear,
  } = useFiltroProveedor({ value, onChange });

  return (
    <div className={styles.container} ref={containerRef}>
      <Search className={styles.searchIcon} />
      <input
        className={styles.input}
        type="text"
        placeholder="Buscar proveedor..."
        value={value ? value.razonSocial : query}
        readOnly={value !== null}
        onChange={(e) => handleQueryChange(e.target.value)}
        onFocus={handleFocus}
      />
      {showClear && (
        <button
          type="button"
          className={styles.clearButton}
          onClick={handleClear}
          aria-label="Limpiar búsqueda"
        >
          <X className="size-3.5" />
        </button>
      )}

      {open && !value && trimmedQuery.length >= 2 && (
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
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default FiltroProveedor;
