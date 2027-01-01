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
    <div className="pointer-events-auto flex h-14 max-w-[calc(100vw-16px)] items-center gap-0.5 overflow-x-auto rounded-[18px] border border-[var(--color-border)] bg-[var(--color-surface)] px-1.5 shadow-[0_4px_15px_rgba(0,0,0,0.12)] sm:h-16 sm:gap-1 sm:px-2">
      <ToolbarButton
        label="Select"
        active={tool === "select"}
        onClick={() => onTool("select")}
      >
        <PointerIcon />
      </ToolbarButton>
      <ToolbarButton
        label="Pan the canvas"
        active={tool === "pan"}
        onClick={() => onTool("pan")}
      >
        <PanIcon />
      </ToolbarButton>
      <ToolbarButton label="Comment — available in a later stage" wide disabled>
        <CommentIcon />
        <span className="hidden text-[14px] font-medium sm:inline">Comment</span>
      </ToolbarButton>
      <ToolbarButton label="Scribble — available in a later stage" wide disabled>
        <ScribbleIcon />
        <span className="hidden text-[14px] font-medium sm:inline">Scribble</span>
      </ToolbarButton>
      <span className="mx-1 hidden h-7 w-px bg-[var(--color-border)] sm:block" />
      <ToolbarButton
        label="Leave a 👍 — available in a later stage"
        disabled
        className="border border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <LikeIcon />
      </ToolbarButton>
      <ToolbarButton
        label="Leave a nerd — available in a later stage"
        disabled
        className="border border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <span className="text-[13px] font-semibold">nerd</span>
      </ToolbarButton>
      <span className="mx-1 h-7 w-px bg-[var(--color-border)]" />
      <ToolbarButton label="Zoom out" onClick={onZoomOut}>
        <MinusIcon />
      </ToolbarButton>
      <button
        type="button"
        className="ui-transition h-12 min-w-[68px] rounded-[11px] px-3 text-[14px] font-medium hover:bg-[var(--color-selection-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
        onClick={onReset}
        aria-label="Reset to 100%"
        title="Reset to 100%"
      >
        {zoom}%
      </button>
      <ToolbarButton label="Zoom in" onClick={onZoomIn}>
        <PlusIcon />
      </ToolbarButton>
    </div>
  );
}

function PointerIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 4.5 19 12.2c.6.3.4 1.2-.3 1.3l-5.4.7-3 4.8c-.4.6-1.3.4-1.4-.3L5 4.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PanIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 11V7.5a1.5 1.5 0 0 1 3 0V11m0-2.5a1.5 1.5 0 0 1 3 0V12m0-2a1.5 1.5 0 0 1 3 0v5.2c0 2.4-1.7 4.3-4.2 4.3H12c-2.2 0-3.5-1-4.4-2.4L6 13.8A1.6 1.6 0 0 1 8.4 12L8 11Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CommentIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 18.5 6.2 15A6.5 6.5 0 1 1 9 19.2L5 18.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ScribbleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 19h3.2L18.4 8.8a2 2 0 0 0-2.8-2.8L5.4 16.2 5 19Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LikeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 11v8H5.8A1.8 1.8 0 0 1 4 17.2V12.8A1.8 1.8 0 0 1 5.8 11H8Zm0 0 2.2-5.1A2 2 0 0 1 12 4.6c1.2 0 2 .9 2 2.1V11h4.1a2 2 0 0 1 2 2.3l-.7 5A2 2 0 0 1 17.4 20H8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 12h12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 6v12M6 12h12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
