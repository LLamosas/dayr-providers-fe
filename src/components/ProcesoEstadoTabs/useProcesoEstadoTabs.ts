import type { EstadoProcesoFiltro } from "../../types";

interface Params {
  value: EstadoProcesoFiltro;
  onChange: (estado: EstadoProcesoFiltro) => void;
}

const TABS: { value: EstadoProcesoFiltro; label: string }[] = [
  { value: "pendientes", label: "Pendientes" },
  { value: "finalizados", label: "Finalizados" },
  { value: "todos", label: "Todos" },
];

export default function useProcesoEstadoTabs({ value, onChange }: Params) {
  const isActive = (tab: EstadoProcesoFiltro) => tab === value;

  const handleSelect = (tab: EstadoProcesoFiltro) => {
    if (tab !== value) onChange(tab);
  };

  return { tabs: TABS, isActive, handleSelect };
}
