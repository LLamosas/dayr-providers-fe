import React from "react";
import { AlertTriangle } from "lucide-react";
import { styles } from "./styles";
import useConfirmDialog from "./useConfirmDialog";

interface Props {
  isOpen: boolean;
  title?: string;
  message?: string;
  confirmLabel?: string;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
}

const ConfirmDialog: React.FC<Props> = ({
  isOpen,
  title,
  message,
  confirmLabel = "Confirmar",
  onClose,
  onConfirm,
}) => {
  const { submitting, error, handleConfirm } = useConfirmDialog({
    isOpen,
    onClose,
    onConfirm,
  });

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} data-modal-open="true" onClick={onClose}>
      <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
        <div className={styles.iconWrapper}>
          <AlertTriangle className={styles.icon} />
        </div>
        {title && <h2 className={styles.title}>{title}</h2>}
        {message && <p className={styles.message}>{message}</p>}
        {error && <p className={styles.error}>{error}</p>}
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
            onClick={handleConfirm}
            disabled={submitting}
          >
            {submitting ? "Enviando..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
