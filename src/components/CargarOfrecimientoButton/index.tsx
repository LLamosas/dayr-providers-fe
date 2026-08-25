import React from "react";
import { styles } from "./styles";
import useCargarOfrecimientoButton from "./useCargarOfrecimientoButton";
import SubirDocumentoModal from "../SubirDocumentoModal";

interface CargarOfrecimientoButtonProps {
  onSuccess: () => void;
}

const CargarOfrecimientoButton: React.FC<CargarOfrecimientoButtonProps> = ({
  onSuccess,
}) => {
  const { isOpen, open, close, handleUpload } = useCargarOfrecimientoButton({
    onSuccess,
  });

  return (
    <>
      <button className={styles.button} onClick={open}>
        Cargar Ofrecimiento
      </button>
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
