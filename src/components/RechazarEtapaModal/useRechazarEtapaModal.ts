import { useState } from "react";
import { useToast } from "../../context/ToastContext";

interface Params {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (motivo: string) => Promise<void>;
}

export default function useRechazarEtapaModal({
  onClose,
  onConfirm,
}: Params) {
  const [motivo, setMotivo] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const toast = useToast();

  const handleSubmit = async () => {
    if (!motivo.trim()) return;
    setSubmitting(true);
    try {
      await onConfirm(motivo.trim());
      setMotivo("");
      onClose();
    } catch (err) {
      toast.notify("Error al enviar motivo", "error");
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  return { motivo, setMotivo, submitting, handleSubmit };
}
