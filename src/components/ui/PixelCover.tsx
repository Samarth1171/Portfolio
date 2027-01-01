import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const masks = {
  a: "/assets/project-mask-pixel-cut-projectA.svg",
  b: "/assets/project-mask-pixel-cut-projectB.svg",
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
      className={cn("relative flex items-center justify-center", className)}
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
