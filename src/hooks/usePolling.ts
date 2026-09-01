import { useEffect, useRef } from "react";
import { hayModalAbierto } from "../lib/modalState";

// Sondeo silencioso en segundo plano: se salta el tick si la pestaña está
// oculta o si hay un modal abierto (ver lib/modalState), para no interrumpir
// al usuario ni gastar llamadas al backend de más.
export default function usePolling(callback: () => void, intervalMs: number) {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  });

  useEffect(() => {
    const tick = () => {
      if (document.visibilityState !== "visible") return;
      if (hayModalAbierto()) return;
      callbackRef.current();
    };

    const intervalId = setInterval(tick, intervalMs);
    return () => clearInterval(intervalId);
  }, [intervalMs]);
}
