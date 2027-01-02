"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const pillRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(fine.matches && !reduced.matches);
    sync();
    fine.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const pill = pillRef.current;
    if (!pill) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    let magnetic: HTMLElement | null = null;

    const paint = () => {
      pill.style.transform = `translate3d(${x + 16}px, ${y + 16}px, 0)`;
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);

      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor], [data-magnetic]",
      );
      const nextLabel = target?.dataset.cursor ?? (target?.closest("a, button") ? "Open" : null);
      setLabel(target ? nextLabel : null);

      const magnet = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-magnetic]");
      if (magnetic && magnetic !== magnet) {
        magnetic.style.transform = "";
        magnetic = null;
      }
      if (magnet) {
        magnetic = magnet;
        const rect = magnet.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        magnet.style.transform = `translate(${dx * 0.18}px, ${dy * 0.18}px)`;
      }
    };

    const onLeave = () => {
      setLabel(null);
      if (magnetic) {
        magnetic.style.transform = "";
        magnetic = null;
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      if (magnetic) magnetic.style.transform = "";
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={pillRef}
      aria-hidden
      className={`pointer-events-none fixed left-0 top-0 z-[80] rounded-full bg-[var(--color-ink)] px-2.5 py-1 text-[11px] font-medium text-white transition-opacity ${
        label ? "opacity-100" : "opacity-0"
      }`}
    >
      {label}
    </div>
  );
}
