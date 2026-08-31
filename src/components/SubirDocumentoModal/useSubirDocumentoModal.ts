import { useEffect, useState } from "react";

interface UseSubirDocumentoModalParams {
  isOpen: boolean;
  archivoOpcional?: boolean;
  onClose: () => void;
  onUpload: (file: File) => Promise<void>;
  onConfirmSinArchivo?: () => Promise<void>;
}

function extraerMensajeError(err: unknown): string {
  if (
    typeof err === "object" &&
    err !== null &&
    "response" in err &&
    typeof (err as { response?: { data?: { message?: string } } }).response
      ?.data?.message === "string"
  ) {
    return (err as { response: { data: { message: string } } }).response.data
      .message;
  }
  return "Ocurrió un error al subir el documento. Intenta de nuevo.";
}

export default function useSubirDocumentoModal({
  isOpen,
  archivoOpcional = false,
  onClose,
  onUpload,
  onConfirmSinArchivo,
}: UseSubirDocumentoModalParams) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Reset del formulario al abrir; ver nota equivalente en useProcesos.ts.
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFile(null);
      setIsDragActive(false);
      setError(null);
      setSubmitting(false);
    }
  }, [isOpen]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] ?? null);
  };

  const handleClearFile = () => {
    setFile(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const handleDragLeave = () => {
    setIsDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) setFile(dropped);
  };

  const handleClose = () => {
    if (submitting) return;
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file && !archivoOpcional) {
      setError("Selecciona un archivo antes de continuar.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      if (file) {
        await onUpload(file);
      } else if (onConfirmSinArchivo) {
        await onConfirmSinArchivo();
      }
      onClose();
    } catch (err) {
      setError(extraerMensajeError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return {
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
  };
}
