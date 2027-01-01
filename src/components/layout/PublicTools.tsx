"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { FloatingToolbar, type HomeTool } from "@/components/home/FloatingToolbar";
import { VisitorTools } from "@/components/home/VisitorTools";
import type { ReactionKind } from "@/components/home/ReactionPile";
import { ToolbarDock } from "@/components/layout/ToolbarDock";

export function PublicTools() {
  const pathname = usePathname();
  const [tool, setTool] = useState<HomeTool>("select");
  const [zoom, setZoom] = useState(100);
  const [reactions, setReactions] = useState<
    Array<{ id: string; kind: ReactionKind; x: number }>
  >([]);

  if (pathname === "/") return null;

  const dropReaction = (kind: ReactionKind) => {
    setReactions((current) => [...current, { id: crypto.randomUUID(), kind, x: 0 }]);
  };

  return (
    <>
      <VisitorTools tool={tool} onTool={setTool} reactions={reactions} />
      <ToolbarDock>
        <FloatingToolbar
          tool={tool}
          onTool={setTool}
          onReact={dropReaction}
          zoom={zoom}
          onZoomOut={() => setZoom((value) => Math.max(50, value - 25))}
          onZoomIn={() => setZoom((value) => Math.min(125, value + 25))}
          onReset={() => setZoom(100)}
        />
      </ToolbarDock>
    </>
  );
}
