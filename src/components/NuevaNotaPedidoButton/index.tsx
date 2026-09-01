import React from "react";
import { FilePlus2 } from "lucide-react";
import { styles } from "./styles";
import useNuevaNotaPedidoButton from "./useNuevaNotaPedidoButton";
import FiltroProveedor from "../FiltroProveedor";
import SubirDocumentoModal from "../SubirDocumentoModal";

interface Props {
  onCreated: (procesoId: string) => void;
}

const NuevaNotaPedidoButton: React.FC<Props> = ({ onCreated }) => {
  const { paso, proveedor, setProveedor, open, close, continuar, handleUpload } =
    useNuevaNotaPedidoButton({ onCreated });

  return (
    <>
      <button className={styles.button} onClick={open}>
        <FilePlus2 className="size-4" />
        Nueva Nota de Pedido
      </button>

      {paso === "proveedor" && (
        <div className={styles.overlay} data-modal-open="true" onClick={close}>
          <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
            <h2 className={styles.title}>Nueva Nota de Pedido</h2>
            <p className={styles.subtitle}>Selecciona el proveedor</p>
            <div className="mt-4">
              <FiltroProveedor value={proveedor} onChange={setProveedor} />
            </div>
            <div className={styles.actions}>
              <button
                type="button"
                className={styles.cancelButton}
                onClick={close}
              >
                Cancelar
              </button>
              <button
                type="button"
                className={styles.continueButton}
                onClick={continuar}
                disabled={!proveedor}
              >
                Continuar
              </button>
            </div>
          </div>
        </div>
      )}

      <SubirDocumentoModal
        isOpen={paso === "archivo"}
        title="Nueva Nota de Pedido"
        etapaNombre={proveedor?.razonSocial}
        onClose={close}
        onUpload={handleUpload}
      />
    </>
  );
};

export default NuevaNotaPedidoButton;
