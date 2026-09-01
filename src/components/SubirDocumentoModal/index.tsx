import React from "react";
import { Info, UploadCloud, FileText, X } from "lucide-react";
import { styles } from "./styles";
import useSubirDocumentoModal from "./useSubirDocumentoModal";

interface SubirDocumentoModalProps {
  isOpen: boolean;
  title: string;
  etapaNombre?: string;
  documentoActualNombre?: string;
  archivoOpcional?: boolean;
  opcionalHint?: string;
  confirmLabel?: string;
  onClose: () => void;
  onUpload: (file: File) => Promise<void>;
  onConfirmSinArchivo?: () => Promise<void>;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const SubirDocumentoModal: React.FC<SubirDocumentoModalProps> = ({
  isOpen,
  title,
  etapaNombre,
  documentoActualNombre,
  archivoOpcional = false,
  opcionalHint,
  confirmLabel,
  onClose,
  onUpload,
  onConfirmSinArchivo,
}) => {
  const {
    file,
    isDragActive,
    submitting,
    error,
    handleFileChange,
    handleClearFile,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleClose,
    handleSubmit,
  } = useSubirDocumentoModal({
    isOpen,
    archivoOpcional,
    onClose,
    onUpload,
    onConfirmSinArchivo,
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
    <div className={styles.overlay} data-modal-open="true" onClick={handleClose}>
      <div
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className={styles.title}>{title}</h2>
        {etapaNombre && <p className={styles.etapaNombre}>{etapaNombre}</p>}
        {archivoOpcional && opcionalHint && (
          <p className={styles.opcionalHint}>{opcionalHint}</p>
        )}

        {documentoActualNombre && (
          <div className={styles.warningBanner}>
            <Info className={styles.warningIcon} />
            <p className={styles.warningText}>
              El archivo actual ({documentoActualNombre}) será reemplazado y
              no podrá recuperarse.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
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

          {error && <p className={styles.error}>{error}</p>}

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={handleClose}
              disabled={submitting}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className={styles.submitButton}
              disabled={submitting || (!file && !archivoOpcional)}
            >
              {submitting
                ? "Subiendo..."
                : (confirmLabel ??
                  (documentoActualNombre ? "Reemplazar" : "Subir"))}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubirDocumentoModal;
