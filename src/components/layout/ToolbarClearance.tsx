"use client";

import { useEffect } from "react";

function safeAreaBottom() {
  const probe = document.createElement("div");
  probe.style.cssText =
    "position:absolute;visibility:hidden;pointer-events:none;padding-bottom:env(safe-area-inset-bottom, 0px)";
  document.body.appendChild(probe);
  const value = Number.parseFloat(getComputedStyle(probe).paddingBottom) || 0;
  probe.remove();
  return value;
}

export function ToolbarClearance() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;

    const update = () => {
      const toolbar = document.querySelector<HTMLElement>("[data-floating-toolbar]");
      const safe = safeAreaBottom();
      if (!toolbar) {
        root.style.setProperty("--toolbar-height", "0px");
        root.style.setProperty("--toolbar-offset", "0px");
        root.style.setProperty(
          "--toolbar-clearance",
          `calc(24px + ${safe}px)`,
        );
        return;
      }
      const rect = toolbar.getBoundingClientRect();
      const offset = Math.max(0, window.innerHeight - rect.bottom);
      const height = Math.ceil(rect.height);
      root.style.setProperty("--toolbar-height", `${height}px`);
      root.style.setProperty("--toolbar-offset", `${Math.ceil(offset)}px`);
      root.style.setProperty(
        "--toolbar-clearance",
        `${Math.ceil(height + offset + safe + 16)}px`,
      );
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    schedule();
    const resize = new ResizeObserver(schedule);
    const watchToolbar = () => {
      const toolbar = document.querySelector("[data-floating-toolbar]");
      if (toolbar) resize.observe(toolbar);
    };
    watchToolbar();
    const mutations = new MutationObserver(() => {
      watchToolbar();
      schedule();
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      mutations.disconnect();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return null;
}
