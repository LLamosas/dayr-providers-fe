import React from "react";
import { styles } from "./styles";
import useRechazarEtapaModal from "./useRechazarEtapaModal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (motivo: string) => Promise<void>;
}

const RechazarEtapaModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const { motivo, setMotivo, submitting, handleSubmit } = useRechazarEtapaModal(
    {
      isOpen,
      onClose,
      onConfirm,
    },
  );

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.title}>Rechazar etapa</h2>
        <textarea
          className={styles.textarea}
          value={motivo}
          onChange={(e) => setMotivo(e.target.value)}
          placeholder="Escribe el motivo del rechazo"
        />
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancel}
            onClick={onClose}
            disabled={submitting}
          >
            Cancelar
          </button>
          <button
            type="button"
            className={styles.confirm}
            onClick={handleSubmit}
            disabled={submitting || !motivo.trim()}
          >
            {submitting ? "Enviando..." : "Rechazar"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RechazarEtapaModal;
