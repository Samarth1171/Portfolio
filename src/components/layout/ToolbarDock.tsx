"use client";

import { useEffect, useRef, type ReactNode } from "react";

function safeAreaBottom() {
  const probe = document.createElement("div");
  probe.style.cssText =
    "position:absolute;visibility:hidden;pointer-events:none;padding-bottom:env(safe-area-inset-bottom, 0px)";
  document.body.appendChild(probe);
  const value = Number.parseFloat(getComputedStyle(probe).paddingBottom) || 0;
  probe.remove();
  return value;
}

export function ToolbarDock({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dock = ref.current;
    if (!dock) return;
    let frame = 0;

    const update = () => {
      const gap = 16 + safeAreaBottom();
      const height = dock.offsetHeight;
      const restTop = window.innerHeight - gap - height;
      const footer = document.querySelector<HTMLElement>("[data-site-footer]");
      const navBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
      let top = restTop;
      if (footer) {
        const footerTop = footer.getBoundingClientRect().top;
        top = Math.min(restTop, footerTop - 12 - height);
      }
      if (top < navBottom + 8) {
        dock.style.visibility = "hidden";
      } else {
        dock.style.visibility = "visible";
      }
      dock.style.top = `${Math.round(Math.max(navBottom + 8, top))}px`;
      dock.style.bottom = "auto";
      dock.style.left = "50%";
      dock.style.right = "auto";
      dock.style.transform = "translateX(-50%)";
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
    observer.observe(dock);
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
      className="pointer-events-none fixed z-50 w-max max-w-[calc(100vw-16px)] will-change-transform"
      style={{ left: "50%", top: "auto", bottom: 16, transform: "translateX(-50%)" }}
    >
      {children}
    </div>
  );
}
