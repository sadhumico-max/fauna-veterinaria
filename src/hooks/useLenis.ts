import { useEffect } from "react";
import Lenis from "lenis";

let instance: Lenis | null = null;

/** Para pausar el scroll suave al abrir un modal: getLenis()?.stop() / .start() */
export const getLenis = () => instance;

/**
 * Scroll suave con Lenis (autoRaf nativo, sin arrastrar GSAP al bundle).
 * enabled=false (intensidad "off") o prefers-reduced-motion → scroll nativo del navegador.
 */
export function useLenis(enabled = true) {
  useEffect(() => {
    if (!enabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoRaf: true,
    });
    instance = lenis;

    return () => {
      lenis.destroy();
      instance = null;
    };
  }, [enabled]);
}
