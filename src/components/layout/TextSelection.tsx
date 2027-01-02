"use client";

import { useEffect, useRef } from "react";

function isEditable(node: Node | null) {
  const element = node instanceof Element ? node : node?.parentElement;
  return Boolean(element?.closest("input, textarea, [contenteditable='true']"));
}

export function TextSelection() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const draw = () => {
      layer.replaceChildren();
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed || selection.rangeCount === 0) return;
      if (isEditable(selection.anchorNode) || isEditable(selection.focusNode)) return;

      const range = selection.getRangeAt(0);
      const rects = [...range.getClientRects()].filter((rect) => rect.width > 1 && rect.height > 1);
      if (rects.length === 0) return;

      const left = Math.min(...rects.map((rect) => rect.left));
      const top = Math.min(...rects.map((rect) => rect.top));
      const right = Math.max(...rects.map((rect) => rect.right));
      const bottom = Math.max(...rects.map((rect) => rect.bottom));

      const box = document.createElement("div");
      box.style.cssText = `position:fixed;left:${left}px;top:${top}px;width:${right - left}px;height:${bottom - top}px;border:1px solid var(--canvas-selection);pointer-events:none;`;
      for (const [x, y] of [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1],
      ] as const) {
        const handle = document.createElement("span");
        handle.style.cssText = `position:absolute;width:7px;height:7px;background:#fff;border:1px solid var(--canvas-selection);left:${x ? "100%" : "0"};top:${y ? "100%" : "0"};transform:translate(-50%,-50%);`;
        box.appendChild(handle);
      }
      const label = document.createElement("span");
      label.textContent = `${Math.round(right - left)} × ${Math.round(bottom - top)}`;
      label.style.cssText =
        "position:absolute;left:0;top:calc(100% + 4px);background:var(--canvas-selection);color:#fff;font:11px var(--font-mono);padding:1px 5px;border-radius:3px;white-space:nowrap;";
      box.appendChild(label);
      layer.appendChild(box);
    };

    document.addEventListener("selectionchange", draw);
    window.addEventListener("scroll", draw, true);
    window.addEventListener("resize", draw);
    return () => {
      document.removeEventListener("selectionchange", draw);
      window.removeEventListener("scroll", draw, true);
      window.removeEventListener("resize", draw);
    };
  }, []);

  return <div ref={layerRef} className="pointer-events-none fixed inset-0 z-[70]" aria-hidden />;
}
