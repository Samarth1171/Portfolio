import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const masks = {
  a: "/assets/project-mask-pixel-cut-projectA.svg",
  b: "/assets/project-mask-pixel-cut-projectB.svg",
  irregular1: "/assets/works-irregular-media-mask-1.svg",
  irregular2: "/assets/works-irregular-media-mask-2.svg",
  irregular3: "/assets/works-irregular-media-mask-3.svg",
} as const;

export function PixelCover({
  variant = "a",
  className,
  children,
}: {
  variant?: keyof typeof masks;
  className?: string;
  children: ReactNode;
}) {
  const mask = `url(${masks[variant]})`;
  return (
    <div
      className={cn("relative flex items-center justify-center overflow-hidden", className)}
      style={{
        WebkitMaskImage: mask,
        maskImage: mask,
        WebkitMaskSize: "100% 100%",
        maskSize: "100% 100%",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
      }}
    >
      {children}
    </div>
  );
}

export function PlaceholderCaption({ children }: { children: ReactNode }) {
  return (
    <span className="relative z-[1] px-3 text-center text-[12px] leading-[18px] text-[var(--color-muted-text)]">
      {children}
    </span>
  );
}
