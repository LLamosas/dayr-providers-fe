export const styles = {
  overlay:
    "fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4",
  panel: "w-full max-w-[380px] rounded-[12px] bg-white p-7 shadow-2xl",
  iconWrapper:
    "mx-auto mb-4 flex size-11 items-center justify-center rounded-full bg-[#FBEAEA]",
  icon: "size-[22px] text-[#FF0000]",
  title: "text-center text-[17px] font-semibold text-slate-900",
  message: "mt-2 text-center text-[13px] leading-relaxed text-slate-500",
  error:
    "mt-3 rounded-lg bg-[#FBEAEA] px-3 py-2 text-center text-xs leading-relaxed text-[#A32D2D]",
  actions: "mt-6 flex gap-3",
  cancel:
    "h-[38px] flex-1 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50",
  confirm:
    "h-[38px] flex-1 rounded-lg border-[1.5px] border-[#FF0000] bg-white text-sm font-medium text-[#FF0000] hover:bg-[#FBEAEA] disabled:opacity-50",
};
