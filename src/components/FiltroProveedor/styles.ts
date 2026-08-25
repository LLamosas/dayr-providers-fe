export const styles = {
  container: "relative w-full max-w-sm",
  searchIcon:
    "pointer-events-none absolute left-3 top-1/3 size-4 -translate-y-1/2 text-slate-400",
  input:
    "h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-8 text-sm text-slate-900 outline-none transition-colors focus:border-[#FF0000] focus:ring-2 focus:ring-[#FF0000]/20 mb-4",
  clearButton:
    "absolute right-2.5 top-1/3 -translate-y-1/2 rounded-full p-0.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600",
  dropdown:
    "absolute z-20 mt-1 max-h-72 w-full overflow-auto rounded-lg border border-slate-200 bg-white py-1 shadow-lg",
  option:
    "block w-full truncate px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50",
  optionMatch: "font-semibold text-slate-900",
  emptyOption: "px-3 py-2 text-sm text-slate-400",
};
