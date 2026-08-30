import { useEffect, useState } from "react";

interface Params {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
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
  return "Ocurrió un error. Intenta de nuevo.";
}

export default function useConfirmDialog({ isOpen, onClose, onConfirm }: Params) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setError(null);
      setSubmitting(false);
    }
  }, [isOpen]);

  const handleConfirm = async () => {
    setSubmitting(true);
    setError(null);
    try {
      await onConfirm();
      onClose();
    } catch (err) {
      setError(extraerMensajeError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return { submitting, error, handleConfirm };
}
