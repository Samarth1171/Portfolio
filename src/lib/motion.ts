export const motionTokens = {
  ease: [0.2, 0.8, 0.2, 1] as const,
  easeEmphasized: [0.16, 1, 0.3, 1] as const,
  durationFast: 0.12,
  durationBase: 0.18,
  durationSlow: 0.32,
  durationIntro: 0.56,
};

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
