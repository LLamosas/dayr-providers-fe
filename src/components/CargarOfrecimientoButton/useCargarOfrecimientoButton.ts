import { useState } from "react";
import api from "../../api/client";

interface UseCargarOfrecimientoButtonParams {
  onSuccess: () => void;
}

export default function useCargarOfrecimientoButton({
  onSuccess,
}: UseCargarOfrecimientoButtonParams) {
  const [isOpen, setIsOpen] = useState(false);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  const handleUpload = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    await api.post("/procesos", formData);
    onSuccess();
  };

  return { isOpen, open, close, handleUpload };
}
