/**
 * Revelado sutil de líneas de título usando CSS puro (EASE_EDITORIAL).
 * Respeta prefers-reduced-motion desde CSS (estado final visible sin animación).
 */
export function TextSplitReveal({
  lines,
  className = "",
  lineClassName = "",
  accentLastLine = false,
  delayStart = 40,
}: {
  lines: string[];
  className?: string;
  lineClassName?: string;
  accentLastLine?: boolean;
  delayStart?: number;
}) {
  return (
    <span className={`block ${className}`}>
      {lines.map((line, i) => {
        const isLast = i === lines.length - 1;
        const extraColor = accentLastLine && isLast ? "text-[#C65300]" : "";
        return (
          <span key={line} className="block overflow-hidden pb-[0.06em]">
            <span
              className={`fauna-reveal-line block ${lineClassName} ${extraColor}`}
              style={{ animationDelay: `${delayStart + i * 80}ms` }}
            >
              {line}
            </span>
          </span>
        );
      })}
    </span>
  );
}
