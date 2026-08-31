import React from "react";
import { styles } from "./styles";
import useRechazarEtapaModal from "./useRechazarEtapaModal";

interface Props {
  isOpen: boolean;
  title?: string;
  warning?: string;
  onClose: () => void;
  onConfirm: (motivo: string) => Promise<void>;
}

const RechazarEtapaModal: React.FC<Props> = ({
  isOpen,
  title = "Rechazar etapa",
  warning,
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
        <h2 className={styles.title}>{title}</h2>

        {warning && (
          <div className={styles.warningBanner}>
            <p className={styles.warningText}>{warning}</p>
          </div>
        )}

        <label className={styles.label} htmlFor="motivo-rechazo">
          Motivo del rechazo
        </label>
        <textarea
          id="motivo-rechazo"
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
            {submitting ? "Enviando..." : "Confirmar rechazo"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RechazarEtapaModal;
