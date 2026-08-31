export const styles = {
  overlay:
    "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4",
  panel: "w-full max-w-md rounded-[12px] bg-white p-6 shadow-2xl text-left",
  title: "text-lg font-semibold text-slate-900",
  etapaNombre: "mt-1 text-xs text-slate-500",
  opcionalHint: "mt-2 text-xs font-medium text-slate-500",

  warningBanner:
    "mt-4 flex items-start gap-2 rounded-lg bg-[#FBEAEA] px-3 py-2.5",
  warningIcon: "mt-0.5 size-4 shrink-0 text-[#A32D2D]",
  warningText: "text-xs leading-relaxed text-[#A32D2D]",

  dropzoneBase:
    "mt-4 flex w-full cursor-pointer flex-col items-center rounded-lg border-[1.5px] px-4 py-6 text-center transition-colors",
  dropzoneEmpty: "border-dashed border-slate-300 bg-[#FAFAFA] hover:bg-slate-100",
  dropzoneDragActive: "border-dashed border-[#FF0000] bg-[#FBEAEA]",
  dropzoneFilled: "flex-row items-center gap-3 border-solid border-slate-200 bg-white px-3 py-3 text-left",

  uploadIcon: "size-6 text-slate-400",
  dropzoneText: "mt-2 text-[13px] text-slate-500",
  dropzoneTextAccent: "font-bold text-[#FF0000]",
  dropzoneHint: "mt-1 text-[11px] text-slate-400",

  fileIconBox:
    "flex size-9 shrink-0 items-center justify-center rounded-md bg-[#FBEAEA]",
  fileIcon: "size-[18px] text-[#FF0000]",
  fileInfo: "min-w-0 flex-1",
  fileName: "truncate text-[13px] font-medium text-slate-800",
  fileSize: "text-[11px] text-slate-400",
  clearFileButton:
    "flex size-6 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600",

  hiddenInput: "hidden",

  error: "mt-3 rounded bg-red-50 p-2 text-sm text-red-700",
  actions: "mt-6 flex justify-end gap-3",
  cancelButton:
    "h-9 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50",
  submitButton:
    "h-9 rounded-lg border-[1.5px] border-[#FF0000] bg-white px-4 text-sm font-medium text-[#FF0000] hover:bg-[#FBEAEA] disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-400 disabled:hover:bg-white",
};
