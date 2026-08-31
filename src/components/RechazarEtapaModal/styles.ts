export const styles = {
  overlay:
    "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4",
  panel: "w-full max-w-md rounded-[12px] bg-white p-6 shadow-2xl text-left",
  title: "text-lg font-semibold text-slate-900",
  warningBanner: "mt-3 rounded-lg bg-[#FBEAEA] px-3 py-2.5",
  warningText: "text-xs leading-relaxed text-[#A32D2D]",
  label: "mt-4 block text-xs font-medium text-slate-600",
  textarea:
    "mt-1.5 h-28 w-full resize-none rounded-lg border border-slate-300 p-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-[#FF0000] focus:ring-2 focus:ring-[#FF0000]/20",
  actions: "mt-5 flex justify-end gap-3",
  cancel:
    "h-9 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50",
  confirm:
    "h-9 rounded-lg border-[1.5px] border-[#FF0000] bg-white px-4 text-sm font-medium text-[#FF0000] hover:bg-[#FBEAEA] disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-400 disabled:hover:bg-white",
};
