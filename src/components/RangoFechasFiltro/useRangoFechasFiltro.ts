interface Params {
  fechaDesde: string;
  fechaHasta: string;
  onChangeDesde: (fecha: string) => void;
  onChangeHasta: (fecha: string) => void;
}

export default function useRangoFechasFiltro({
  fechaDesde,
  fechaHasta,
  onChangeDesde,
  onChangeHasta,
}: Params) {
  const handleDesdeChange = (fecha: string) => {
    onChangeDesde(fecha);
    // Si "Desde" queda después de "Hasta", corre "Hasta" para mantener el
    // rango válido en vez de dejar un filtro que nunca matchea nada.
    if (fecha && fechaHasta && fecha > fechaHasta) onChangeHasta(fecha);
  };

  const handleHastaChange = (fecha: string) => {
    onChangeHasta(fecha);
    if (fecha && fechaDesde && fecha < fechaDesde) onChangeDesde(fecha);
  };

  return { handleDesdeChange, handleHastaChange };
}
