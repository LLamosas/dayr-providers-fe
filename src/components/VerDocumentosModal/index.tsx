import React from "react";
import { styles } from "./styles";
import useVerDocumentosModal from "./useVerDocumentosModal";
import SubirDocumentoModal from "../SubirDocumentoModal";
import api from "../../api/client";
import type { DocumentoEtapa } from "../../types";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  documentos: DocumentoEtapa[];
  procesoId?: string;
  etapaId?: string;
  puedeResubir?: boolean;
  isAdmin?: boolean;
  onResubirSuccess?: () => void;
}

const VerDocumentosModal: React.FC<Props> = ({
  isOpen,
  onClose,
  documentos,
  procesoId,
  etapaId,
  puedeResubir = false,
  isAdmin = false,
  onResubirSuccess = () => {},
}) => {
  const { downloadingId, handleDownload } = useVerDocumentosModal();
  const [openUpload, setOpenUpload] = React.useState(false);

  if (!isOpen) return null;

  const handleResubirUpload = async (file: File) => {
    if (!procesoId || !etapaId) {
      throw new Error("Faltan datos del proceso/etapa para resubir");
    }
    const basePath = isAdmin ? "/admin/procesos" : "/procesos";
    const formData = new FormData();
    formData.append("file", file);

    await api.post(`${basePath}/${procesoId}/etapas/${etapaId}/documentos/resubir`, formData);
    onResubirSuccess();
  };

  return (
    <div className={styles.overlay} data-modal-open="true" onClick={onClose}>
      <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.title}>Documentos</h2>
        {documentos.length === 0 ? (
          <p className={styles.empty}>No hay documentos.</p>
        ) : (
          <ul className={styles.list}>
            {documentos.map((d) => (
              <li key={d.id} className={styles.item}>
                <div>
                  <div className={styles.name}>{d.nombreOriginal}</div>
                  <div className={styles.date}>{d.createdAt}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className={styles.download}
                    onClick={() => handleDownload(d.id, d.nombreOriginal)}
                    disabled={downloadingId === d.id}
                  >
                    {downloadingId === d.id ? "Descargando..." : "Descargar"}
                  </button>

                  {puedeResubir && (
                    <button
                      className="px-3 py-1 border rounded text-sm bg-yellow-100"
                      onClick={() => setOpenUpload(true)}
                    >
                      Corregir / Volver a subir
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.actions}>
          <button className={styles.close} onClick={onClose}>
            Cerrar
          </button>
        </div>

        <SubirDocumentoModal
          isOpen={openUpload}
          title="Corregir documento"
          documentoActualNombre={documentos[0]?.nombreOriginal}
          onClose={() => setOpenUpload(false)}
          onUpload={async (file: File) => {
            await handleResubirUpload(file);
            setOpenUpload(false);
            onClose();
          }}
        />
      </div>
    </div>
  );
};

export default VerDocumentosModal;
