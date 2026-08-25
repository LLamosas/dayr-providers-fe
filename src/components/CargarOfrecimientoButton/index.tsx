import React from "react";
import { UploadCloud } from "lucide-react";
import { styles } from "./styles";
import useCargarOfrecimientoButton from "./useCargarOfrecimientoButton";
import SubirDocumentoModal from "../SubirDocumentoModal";

interface CargarOfrecimientoButtonProps {
  onSuccess: () => void;
  variant?: "default" | "emptyState";
}

const CargarOfrecimientoButton: React.FC<CargarOfrecimientoButtonProps> = ({
  onSuccess,
  variant = "default",
}) => {
  const { isOpen, open, close, handleUpload } = useCargarOfrecimientoButton({
    onSuccess,
  });

  return (
    <>
      {variant === "emptyState" ? (
        <button className={styles.emptyStateButton} onClick={open}>
          <UploadCloud className="size-4" />
          Cargar ofrecimiento
        </button>
      ) : (
        <button className={styles.button} onClick={open}>
          Cargar Ofrecimiento
        </button>
      )}
      <SubirDocumentoModal
        isOpen={isOpen}
        title="Cargar Ofrecimiento"
        etapaNombre="Crea un nuevo proceso adjuntando el documento de ofrecimiento."
        onClose={close}
        onUpload={handleUpload}
      />
    </>
  );
};

export default CargarOfrecimientoButton;
