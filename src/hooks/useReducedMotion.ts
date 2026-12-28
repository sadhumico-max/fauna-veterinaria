import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/** true cuando el usuario pidió menos movimiento. Reacciona a cambios en vivo. */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia(QUERY).matches
  );
  useEffect(() => {
    const m = window.matchMedia(QUERY);
    const on = () => setReduced(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return reduced;
}
