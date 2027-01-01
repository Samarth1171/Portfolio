"use client";

import { ToolbarButton } from "@/components/ui/ToolbarButton";

type Tool = "select" | "pan";

export function FloatingToolbar({
  tool,
  onTool,
  zoom,
  onZoomOut,
  onZoomIn,
  onReset,
}: {
  tool: Tool;
  onTool: (tool: Tool) => void;
  zoom: number;
  onZoomOut: () => void;
  onZoomIn: () => void;
  onReset: () => void;
}) {
  return (
    <div className="pointer-events-auto flex h-14 max-w-[calc(100vw-16px)] items-center gap-0.5 overflow-x-auto rounded-[var(--radius-toolbar-shell)] border border-[var(--color-border)] bg-[var(--color-surface)] px-1.5 shadow-[var(--shadow-toolbar)] sm:h-16 sm:gap-1 sm:px-2">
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
      <ToolbarButton label="Comment — available in a later stage" wide disabled>
        <Icon src="/assets/icons/comment.svg" />
        <span className="hidden text-[14px] font-medium sm:inline">Comment</span>
      </ToolbarButton>
      <ToolbarButton label="Scribble — available in a later stage" wide disabled>
        <Icon src="/assets/icons/scribble.svg" />
        <span className="hidden text-[14px] font-medium sm:inline">Scribble</span>
      </ToolbarButton>
      <span className="mx-1 hidden h-7 w-px bg-[var(--color-border)] sm:block" />
      <ToolbarButton
        label="Leave a 👍 — available in a later stage"
        disabled
        className="border border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <Icon src="/assets/icons/like.svg" />
      </ToolbarButton>
      <ToolbarButton
        label="Leave a nerd — available in a later stage"
        disabled
        className="border border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <span className="text-[13px] font-semibold text-[#17171a]">nerd</span>
      </ToolbarButton>
      <span className="mx-1 h-7 w-px bg-[var(--color-border)]" />
      <ToolbarButton label="Zoom out" onClick={onZoomOut}>
        <Icon src="/assets/icons/zoom-out.svg" />
      </ToolbarButton>
      <button
        type="button"
        className="ui-transition h-12 min-w-[68px] rounded-[11px] px-3 text-[14px] font-medium hover:bg-[var(--color-selection-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-selection)]"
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
