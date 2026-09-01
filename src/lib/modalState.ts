// Los overlays de los modales (ConfirmDialog, SubirDocumentoModal,
// VerDocumentosModal, RechazarEtapaModal, NuevaNotaPedidoButton) marcan su
// overlay raíz con data-modal-open="true" mientras están abiertos. El
// polling (ver hooks/usePolling) consulta esto para pausarse sin que cada
// hook de datos necesite conocer el estado de cada modal individualmente.
export function hayModalAbierto(): boolean {
  return document.querySelector('[data-modal-open="true"]') !== null;
}
