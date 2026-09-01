import React from "react";
import { UploadCloud, FileText, X } from "lucide-react";
import { styles } from "./styles";
import useRechazarEtapaModal from "./useRechazarEtapaModal";

interface Props {
  isOpen: boolean;
  title?: string;
  warning?: string;
  requiereArchivo?: boolean;
  onClose: () => void;
  onConfirm: (motivo: string, file: File | null) => Promise<void>;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const RechazarEtapaModal: React.FC<Props> = ({
  isOpen,
  title = "Rechazar etapa",
  warning,
  requiereArchivo = false,
  onClose,
  onConfirm,
}) => {
  const {
    motivo,
    setMotivo,
    file,
    isDragActive,
    submitting,
    puedeConfirmar,
    handleFileChange,
    handleClearFile,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleSubmit,
  } = useRechazarEtapaModal({
    isOpen,
    requiereArchivo,
    onClose,
    onConfirm,
  });

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const dropzoneClassName = `${styles.dropzoneBase} ${
    file
      ? styles.dropzoneFilled
      : isDragActive
        ? styles.dropzoneDragActive
        : styles.dropzoneEmpty
  }`;

  return (
    <div className={styles.overlay} data-modal-open="true" onClick={onClose}>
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

        {requiereArchivo && (
          <>
            <label className={styles.label}>Ofrecimiento</label>
            <div
              className={dropzoneClassName}
              onClick={() => !submitting && fileInputRef.current?.click()}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              role="button"
              tabIndex={0}
            >
              {file ? (
                <>
                  <div className={styles.fileIconBox}>
                    <FileText className={styles.fileIcon} />
                  </div>
                  <div className={styles.fileInfo}>
                    <div className={styles.fileName}>{file.name}</div>
                    <div className={styles.fileSize}>
                      {formatFileSize(file.size)}
                    </div>
                  </div>
                  <button
                    type="button"
                    className={styles.clearFileButton}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleClearFile();
                    }}
                    aria-label="Quitar archivo"
                  >
                    <X className="size-4" />
                  </button>
                </>
              ) : (
                <>
                  <UploadCloud className={styles.uploadIcon} />
                  <p className={styles.dropzoneText}>
                    <span className={styles.dropzoneTextAccent}>
                      Haz click para elegir
                    </span>{" "}
                    o arrastra el archivo aquí
                  </p>
                  <p className={styles.dropzoneHint}>
                    PDF, JPG o PNG · máx. 25MB
                  </p>
                </>
              )}
            </div>
            <input
              ref={fileInputRef}
              className={styles.hiddenInput}
              type="file"
              accept="application/pdf,image/jpeg,image/png"
              onChange={handleFileChange}
              disabled={submitting}
            />
          </>
        )}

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
            disabled={submitting || !puedeConfirmar}
          >
            {submitting ? "Enviando..." : "Confirmar rechazo"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RechazarEtapaModal;
