import { useRef } from "react";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

/** Halo de luz sutil que sigue al cursor (solo dispositivos con hover y sin reduced-motion). */
export function SpotlightArea({
  children,
  color = "var(--accent)",
  size = 420,
  className = "",
  intensity = 22,
}: {
  children: ReactNode;
  color?: string;
  size?: number;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        ref.current.style.setProperty("--x", `${e.clientX - r.left}px`);
        ref.current.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
      style={{ ["--x" as string]: "68%", ["--y" as string]: "28%" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(${size}px circle at var(--x) var(--y), color-mix(in srgb, ${color} ${intensity}%, transparent), transparent 70%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
