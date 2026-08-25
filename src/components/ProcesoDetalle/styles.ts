export const styles = {
  header: "mb-6 flex items-start justify-between gap-4",
  brandRow: "flex items-center gap-2",
  brandBadge:
    "inline-flex items-center rounded-full border-[1.5px] border-[#FF0000] px-2.5 py-0.5 text-[11px] font-bold text-[#FF0000]",
  brandText: "text-[13px] text-slate-400",
  title: "mt-2 text-left text-[22px] font-semibold text-slate-900",
  subtitle: "mt-1 text-left text-[13px] text-slate-500",
  volverButton: "border-slate-300 bg-white text-slate-700 hover:bg-slate-50",

  progressCard:
    "mb-4 flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-4",
  progressTrack: "h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200",
  progressFill: "h-full rounded-full bg-[#FF0000]",
  progressLabel: "shrink-0 text-[13px] text-slate-500",

  etapaList: "space-y-3",
  etapaCard: "rounded-lg border border-slate-200 bg-white p-4",
  etapaCardBloqueada: "bg-[#FAFAFA] opacity-65",
  etapaHeader: "flex items-center justify-between gap-3",
  etapaName: "font-medium text-slate-900",
  badgeBase:
    "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",

  documentosList: "mt-3 space-y-2",
  documentRow: "flex items-center justify-between gap-3",
  documentName: "text-[13px] font-medium text-slate-800",
  documentDate: "text-[11px] text-slate-400",
  documentActions: "flex shrink-0 items-center gap-2",

  descargarButton:
    "border-slate-300 bg-white text-slate-700 hover:bg-slate-50",
  corregirButton: "border-[#F09595] bg-white text-[#A32D2D] hover:bg-[#FDECEC]",
  subirButton: "bg-[#1A1A1A] text-white hover:bg-[#1A1A1A]/90",
};

export const estadoVisual: Record<
  string,
  { border: string; badge: string; label: string }
> = {
  APROBADA: {
    border: "border-l-[3px] border-l-[#2F7D4F]",
    badge: "bg-[#2F7D4F] text-white",
    label: "Recibido",
  },
  PENDIENTE: {
    border: "border-l-[3px] border-l-[#C9930E]",
    badge: "bg-[#C9930E] text-white",
    label: "Pendiente",
  },
  BLOQUEADA: {
    border: "border-l-[3px] border-l-[#B0B7C3]",
    badge: "bg-[#B0B7C3] text-white",
    label: "Bloqueada",
  },
};

// Fallback para estados legados (ej. EN_REVISION) que ya no forman parte del
// flujo real: solo se muestra el badge, sin borde de color ni acciones.
export const estadoVisualFallback = {
  border: "border-l-[3px] border-l-[#B0B7C3]",
  badge: "bg-slate-400 text-white",
};
