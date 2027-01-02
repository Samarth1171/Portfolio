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

function viewportBox() {
  const view = window.visualViewport;
  if (!view) {
    return { top: 0, left: 0, height: window.innerHeight, width: window.innerWidth };
  }
  return { top: view.offsetTop, left: view.offsetLeft, height: view.height, width: view.width };
}

export function ToolbarDock({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dock = ref.current;
    if (!dock) return;
    let frame = 0;

    const update = () => {
      const view = viewportBox();
      const gap = 12 + safeAreaBottom();
      const height = dock.offsetHeight;
      const width = dock.offsetWidth;
      const top = view.top + view.height - gap - height;
      const left = view.left + Math.max(8, (view.width - width) / 2);
      dock.style.visibility = "visible";
      dock.style.top = `${Math.round(top)}px`;
      dock.style.bottom = "auto";
      dock.style.left = `${Math.round(left)}px`;
      dock.style.right = "auto";
      dock.style.transform = "none";
      dock.style.maxWidth = `${Math.max(0, view.width - 16)}px`;
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.visualViewport?.addEventListener("resize", schedule);
    window.visualViewport?.addEventListener("scroll", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(dock);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.visualViewport?.removeEventListener("resize", schedule);
      window.visualViewport?.removeEventListener("scroll", schedule);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-toolbar-dock=""
      className="pointer-events-none fixed z-50 w-max max-w-[calc(100vw-16px)] overflow-x-auto"
      style={{ left: "50%", top: "auto", bottom: 16, transform: "translateX(-50%)" }}
    >
      {children}
    </div>
  );
}
