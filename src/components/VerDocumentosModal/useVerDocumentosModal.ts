import { useState } from "react";

export default function useVerDocumentosModal() {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleDownload = async (id: string, filename?: string) => {
    try {
      setDownloadingId(id);
      const token = localStorage.getItem("token");
      const res = await fetch(
        `${import.meta.env.VITE_API_URL ?? "http://localhost:3001"}/documentos/${id}/descarga`,
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        },
      );
      if (!res.ok) throw new Error("Error descargando documento");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename ?? "documento";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setDownloadingId(null);
    }
  };

  return { downloadingId, handleDownload };
}
