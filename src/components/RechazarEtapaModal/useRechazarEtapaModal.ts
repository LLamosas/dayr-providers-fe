import { useEffect, useState } from "react";
import { useToast } from "../../context/ToastContext";

interface Params {
  isOpen: boolean;
  requiereArchivo?: boolean;
  onClose: () => void;
  onConfirm: (motivo: string, file: File | null) => Promise<void>;
}

export default function useRechazarEtapaModal({
  isOpen,
  requiereArchivo = false,
  onClose,
  onConfirm,
}: Params) {
  const [motivo, setMotivo] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const toast = useToast();

  useEffect(() => {
    // Reset del formulario al abrir; ver nota equivalente en useProcesos.ts.
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMotivo("");
      setFile(null);
      setIsDragActive(false);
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

  const puedeConfirmar =
    motivo.trim().length > 0 && (!requiereArchivo || file !== null);

  const handleSubmit = async () => {
    if (!puedeConfirmar) return;
    setSubmitting(true);
    try {
      await onConfirm(motivo.trim(), file);
      setMotivo("");
      setFile(null);
      onClose();
    } catch (err) {
      toast.notify("Error al enviar motivo", "error");
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  return {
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
  };
}
