"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ToolbarDock({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dock = ref.current;
    if (!dock) return;
    let frame = 0;

    const update = () => {
      const gap = 16;
      const height = dock.offsetHeight;
      const restTop = window.innerHeight - gap - height;
      const footer = document.querySelector<HTMLElement>("[data-site-footer]");
      let top = restTop;
      if (footer) {
        const footerTop = footer.getBoundingClientRect().top;
        top = Math.min(restTop, footerTop - gap - height);
      }
      dock.style.top = "auto";
      dock.style.bottom = "0px";
      dock.style.transform = `translate3d(-50%, ${Math.round(top + height - window.innerHeight)}px, 0)`;
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    const footer = document.querySelector("[data-site-footer]");
    if (footer) observer.observe(footer);
    const interval = window.setInterval(schedule, 200);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(interval);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-toolbar-dock=""
      className="pointer-events-none fixed bottom-0 left-1/2 z-50 -translate-x-1/2 will-change-transform"
    >
      {children}
    </div>
  );
}
