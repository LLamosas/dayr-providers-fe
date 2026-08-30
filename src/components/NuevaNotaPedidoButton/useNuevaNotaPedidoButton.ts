import { useState } from "react";
import api from "../../api/client";
import type { Proveedor } from "../../types";

interface Params {
  onCreated: (procesoId: string) => void;
}

type Paso = "cerrado" | "proveedor" | "archivo";

export default function useNuevaNotaPedidoButton({ onCreated }: Params) {
  const [paso, setPaso] = useState<Paso>("cerrado");
  const [proveedor, setProveedor] = useState<Proveedor | null>(null);

  const open = () => {
    setProveedor(null);
    setPaso("proveedor");
  };

  const close = () => {
    setPaso("cerrado");
    setProveedor(null);
  };

  const continuar = () => {
    if (proveedor) setPaso("archivo");
  };

  const handleUpload = async (file: File) => {
    if (!proveedor) return;
    const formData = new FormData();
    formData.append("proveedorId", proveedor.id);
    formData.append("file", file);
    const { data } = await api.post("/admin/procesos", formData);
    close();
    onCreated(data.id);
  };

  return {
    paso,
    proveedor,
    setProveedor,
    open,
    close,
    continuar,
    handleUpload,
  };
}
