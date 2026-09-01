import React from "react";
import { styles } from "./styles";
import useRangoFechasFiltro from "./useRangoFechasFiltro";

interface Props {
  fechaDesde: string;
  fechaHasta: string;
  onChangeDesde: (fecha: string) => void;
  onChangeHasta: (fecha: string) => void;
}

const RangoFechasFiltro: React.FC<Props> = ({
  fechaDesde,
  fechaHasta,
  onChangeDesde,
  onChangeHasta,
}) => {
  const { handleDesdeChange, handleHastaChange } = useRangoFechasFiltro({
    fechaDesde,
    fechaHasta,
    onChangeDesde,
    onChangeHasta,
  });

  return (
    <div className={styles.wrapper}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="fecha-desde">
          Desde
        </label>
        <input
          id="fecha-desde"
          type="date"
          className={styles.input}
          value={fechaDesde}
          onChange={(e) => handleDesdeChange(e.target.value)}
        />
      </div>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="fecha-hasta">
          Hasta
        </label>
        <input
          id="fecha-hasta"
          type="date"
          className={styles.input}
          value={fechaHasta}
          onChange={(e) => handleHastaChange(e.target.value)}
        />
      </div>
    </div>
  );
};

export default RangoFechasFiltro;
