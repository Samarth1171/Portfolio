"use client";

import { ToolbarButton } from "@/components/ui/ToolbarButton";

export type HomeTool = "select" | "pan" | "comment" | "scribble" | "like" | "nerd";

export function FloatingToolbar({
  tool,
  onTool,
  zoom,
  onZoomOut,
  onZoomIn,
  onReset,
}: {
  tool: HomeTool;
  onTool: (tool: HomeTool) => void;
  zoom: number;
  onZoomOut: () => void;
  onZoomIn: () => void;
  onReset: () => void;
}) {
  return (
    <div className="pointer-events-auto flex h-[60px] max-w-[calc(100vw-20px)] items-center gap-1 overflow-x-auto rounded-[18px] border border-[var(--color-border)] bg-[var(--color-surface)] px-2 shadow-[var(--shadow-toolbar)] md:h-16 md:gap-1.5 md:px-2.5">
      <ToolbarButton
        label="Select"
        active={tool === "select"}
        onClick={() => onTool("select")}
      >
        <Icon
          src={
            tool === "select"
              ? "/assets/icons/pointer-active.svg"
              : "/assets/icons/pointer.svg"
          }
        />
      </ToolbarButton>
      <ToolbarButton
        label="Pan the canvas"
        active={tool === "pan"}
        onClick={() => onTool("pan")}
      >
        <Icon src="/assets/icons/pan.svg" />
      </ToolbarButton>
      <ToolbarButton
        label="Comment — click or drag over an area to leave a note"
        wide
        active={tool === "comment"}
        tone="comment"
        onClick={() => onTool(tool === "comment" ? "select" : "comment")}
      >
        <Icon src="/assets/icons/comment.svg" />
        <span className="hidden text-[14px] font-medium sm:inline">Comment</span>
      </ToolbarButton>
      <ToolbarButton
        label="Scribble — draw something. Only you can see it."
        wide
        active={tool === "scribble"}
        onClick={() => onTool(tool === "scribble" ? "select" : "scribble")}
      >
        <Icon src="/assets/icons/scribble.svg" />
        <span className="hidden text-[14px] font-medium sm:inline">Scribble</span>
      </ToolbarButton>
      <span className="mx-1 hidden h-7 w-px bg-[var(--color-border)] sm:block" />
      <ToolbarButton
        label="Leave a 👍"
        active={tool === "like"}
        className="border border-[var(--color-border)] bg-[var(--color-surface)]"
        onClick={() => onTool(tool === "like" ? "select" : "like")}
      >
        <Icon src="/assets/icons/like.svg" />
      </ToolbarButton>
      <ToolbarButton
        label="Leave a “nerd”"
        active={tool === "nerd"}
        className="border border-[var(--color-border)] bg-[var(--color-surface)]"
        onClick={() => onTool(tool === "nerd" ? "select" : "nerd")}
      >
        <span className="text-[13px] font-semibold">nerd</span>
      </ToolbarButton>
      <span className="mx-1 h-7 w-px bg-[var(--color-border)]" />
      <ToolbarButton label="Zoom out" onClick={onZoomOut}>
        <Icon src="/assets/icons/zoom-out.svg" />
      </ToolbarButton>
      <button
        type="button"
        className="ui-transition h-11 min-h-11 min-w-[52px] rounded-[11px] px-2 text-[13px] font-medium hover:bg-[var(--color-selection-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-selection)] md:h-12 md:min-w-[68px] md:text-[14px]"
        onClick={onReset}
        aria-label="Reset to 100%"
        title="Reset to 100%"
      >
        {zoom}%
      </button>
      <ToolbarButton label="Zoom in" onClick={onZoomIn}>
        <Icon src="/assets/icons/zoom-in.svg" />
      </ToolbarButton>
    </div>
  );
}

function Icon({ src }: { src: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" width={26} height={26} />
  );
}
