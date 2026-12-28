import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { CSS_EASE_EDITORIAL } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

interface CommonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  ariaLabel?: string;
}

type AnchorProps = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: undefined;
  type?: undefined;
};

type ButtonProps = CommonProps & {
  href?: undefined;
  target?: undefined;
  rel?: undefined;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

/**
 * Botón o enlace con atracción magnética sutil (máx 6px) solo en puntero mouse.
 * Respeta prefers-reduced-motion y mantiene min-h-11 (44px) para objetivos táctiles cómodos.
 */
export function MagneticButton(props: AnchorProps | ButtonProps) {
  const { children, className = "", strength = 6, ariaLabel } = props;
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const max = Math.min(6, strength);
    setOffset({
      x: Math.max(-max, Math.min(max, dx * max)),
      y: Math.max(-max, Math.min(max, dy * max)),
    });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const style = reduced
    ? undefined
    : {
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: `transform 0.35s ${CSS_EASE_EDITORIAL}`,
      };

  const sharedClasses = `inline-flex min-h-11 items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface-dark ${className}`;

  if (props.href !== undefined) {
    return (
      <a
        ref={ref}
        href={props.href}
        target={props.target}
        rel={props.rel}
        aria-label={ariaLabel}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        style={style}
        className={sharedClasses}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={props.type ?? "button"}
      onClick={props.onClick}
      aria-label={ariaLabel}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={style}
      className={sharedClasses}
    >
      {children}
    </button>
  );
}
