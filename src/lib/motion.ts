export const motionTokens = {
  ease: [0, 0, 0.2, 1] as const,
  easeEmphasized: [0.4, 0, 0.2, 1] as const,
  durationFast: 0.12,
  durationBase: 0.23,
  durationSlow: 0.42,
  durationIntro: 0.42,
};

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
