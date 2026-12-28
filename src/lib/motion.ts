export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
export const CSS_EASE_EDITORIAL = "cubic-bezier(0.22, 1, 0.36, 1)";

export const SPRING_UI = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
  mass: 0.8,
};

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.25,
} as const;
