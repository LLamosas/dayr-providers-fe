import React from "react";
import { styles } from "./styles";
import useProcesoEstadoTabs from "./useProcesoEstadoTabs";
import type { EstadoProcesoFiltro } from "../../types";

interface Props {
  value: EstadoProcesoFiltro;
  onChange: (estado: EstadoProcesoFiltro) => void;
}

const ProcesoEstadoTabs: React.FC<Props> = ({ value, onChange }) => {
  const { tabs, isActive, handleSelect } = useProcesoEstadoTabs({
    value,
    onChange,
  });

  return (
    <div className={styles.wrapper}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          type="button"
          onClick={() => handleSelect(tab.value)}
          className={isActive(tab.value) ? styles.tabActive : styles.tab}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default ProcesoEstadoTabs;
