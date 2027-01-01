"use client";

import { ToolbarButton } from "@/components/ui/ToolbarButton";
import type { ReactionKind } from "./ReactionPile";

export type HomeTool = "select" | "pan" | "comment" | "scribble";

export function FloatingToolbar({
  tool,
  onTool,
  onReact,
  zoom,
  onZoomOut,
  onZoomIn,
  onReset,
}: {
  tool: HomeTool;
  onTool: (tool: HomeTool) => void;
  onReact: (kind: ReactionKind, x: number) => void;
  zoom: number;
  onZoomOut: () => void;
  onZoomIn: () => void;
  onReset: () => void;
}) {
  return (
    <div className="pointer-events-auto flex h-[60px] max-w-[calc(100vw-8px)] items-center justify-center gap-0.5 rounded-[18px] border border-[var(--color-border)] bg-[var(--color-surface)] px-1 shadow-[var(--shadow-toolbar)] min-[360px]:gap-1 min-[360px]:px-2 md:h-16 md:max-w-[calc(100vw-16px)] md:gap-1.5 md:px-2.5">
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
      <ToolbarButton
        label="Comment — click or drag over an area to leave a note"
        wide
        active={tool === "comment"}
        tone="comment"
        onClick={() => onTool(tool === "comment" ? "select" : "comment")}
      >
        <CommentIcon />
        <span className="hidden text-[14px] font-medium sm:inline">Comment</span>
      </ToolbarButton>
      <ToolbarButton
        label="Scribble — draw something. Only you can see it."
        wide
        active={tool === "scribble"}
        onClick={() => onTool(tool === "scribble" ? "select" : "scribble")}
      >
        <ScribbleIcon />
        <span className="hidden text-[14px] font-medium sm:inline">Scribble</span>
      </ToolbarButton>
      <span className="mx-0.5 h-7 w-px shrink-0 bg-[var(--color-border)] md:mx-1" />
      <ToolbarButton
        label="Leave a thumbs up"
        className="touch-manipulation border border-[var(--color-border)] bg-white"
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          onReact("like", rect.left + rect.width / 2);
        }}
      >
        <LikeIcon />
      </ToolbarButton>
      <ToolbarButton
        label="Leave a “nerd”"
        className="touch-manipulation w-11 min-w-11 border border-[var(--color-border)] bg-white px-0 min-[360px]:w-auto min-[360px]:px-2"
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          onReact("nerd", rect.left + rect.width / 2);
        }}
      >
        <span className="text-[13px] font-semibold">nerd</span>
      </ToolbarButton>
      <span className="mx-0.5 hidden h-7 w-px shrink-0 bg-[var(--color-border)] md:mx-1 md:block" />
      <div className="hidden items-center gap-1 md:flex">
        <ToolbarButton label="Zoom out" onClick={onZoomOut}>
          <MinusIcon />
        </ToolbarButton>
        <button
          type="button"
          className="ui-transition h-11 min-h-11 min-w-[68px] shrink-0 rounded-[11px] px-2 text-[14px] font-medium hover:bg-[var(--color-selection-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-selection)] md:h-12"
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
      <button
        type="button"
        className="ui-transition hidden h-11 min-h-11 min-w-11 shrink-0 rounded-[11px] px-1.5 text-[13px] font-medium hover:bg-[var(--color-selection-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-selection)] min-[360px]:inline-flex min-[360px]:items-center min-[360px]:justify-center md:hidden"
        onClick={onReset}
        aria-label={zoom === 100 ? "Zoom is 100%" : "Reset to 100%"}
        title="Reset to 100%"
      >
        {zoom}%
      </button>
    </div>
  );
}

function PointerIcon() {
  return (
    <svg aria-hidden viewBox="14 12 24 24" className="size-6" fill="none">
      <path
        d="M21.5626 30.0266C21.6202 30.2855 21.7556 30.5205 21.9506 30.7002C22.1456 30.8798 22.3908 30.9956 22.6535 31.0319C22.9162 31.0682 23.1837 31.0234 23.4201 30.9033C23.6565 30.7833 23.8506 30.5938 23.9763 30.3603L26.2404 27.0095L31.5563 32.3255C31.6637 32.4328 31.7911 32.5179 31.9313 32.576C32.0716 32.6341 32.2219 32.664 32.3737 32.664C32.5255 32.664 32.6758 32.6341 32.8161 32.576C32.9563 32.5179 33.0837 32.4328 33.1911 32.3255L34.3253 31.1912C34.4327 31.0839 34.5178 30.9564 34.5759 30.8162C34.634 30.6759 34.6639 30.5256 34.6639 30.3738C34.6639 30.222 34.634 30.0717 34.5759 29.9315C34.5178 29.7912 34.4327 29.6638 34.3253 29.5565L29.0094 24.2405L32.3818 21.9764C32.6153 21.8506 32.8048 21.6565 32.9247 21.42C33.0447 21.1835 33.0895 20.9159 33.0531 20.6532C33.0166 20.3906 32.9007 20.1453 32.7209 19.9504C32.5411 19.7554 32.306 19.6202 32.0471 19.5627L17.3333 15.3334L21.5626 30.0266Z"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PanIcon() {
  return (
    <svg aria-hidden viewBox="14 10 24 28" className="size-6" fill="none">
      <path d="M21.6667 25.0834V16.9584C21.6667 16.5274 21.838 16.1141 22.1427 15.8093C22.4474 15.5046 22.8608 15.3334 23.2917 15.3334C23.7227 15.3334 24.1361 15.5046 24.4408 15.8093C24.7455 16.1141 24.9167 16.5274 24.9167 16.9584V24" stroke="currentColor" strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24.9167 16.9583V14.7916C24.9167 14.5782 24.9588 14.3669 25.0404 14.1698C25.1221 13.9726 25.2418 13.7935 25.3927 13.6426C25.5436 13.4917 25.7227 13.372 25.9199 13.2903C26.117 13.2087 26.3284 13.1666 26.5417 13.1666C26.7551 13.1666 26.9665 13.2087 27.1636 13.2903C27.3608 13.372 27.5399 13.4917 27.6908 13.6426C27.8417 13.7935 27.9614 13.9726 28.0431 14.1698C28.1247 14.3669 28.1667 14.5782 28.1667 14.7916V24" stroke="currentColor" strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M28.1667 16.9584C28.1667 16.5274 28.338 16.1141 28.6427 15.8093C28.9474 15.5046 29.3608 15.3334 29.7917 15.3334C30.2227 15.3334 30.636 15.5046 30.9408 15.8093C31.2455 16.1141 31.4167 16.5274 31.4167 16.9584V24" stroke="currentColor" strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M31.4166 19.125C31.4166 18.694 31.5878 18.2807 31.8926 17.976C32.1973 17.6712 32.6106 17.5 33.0416 17.5C33.4726 17.5 33.8859 17.6712 34.1907 17.976C34.4954 18.2807 34.6666 18.694 34.6666 19.125V28.3333C34.6666 30.0572 33.9818 31.7105 32.7628 32.9295C31.5438 34.1485 29.8905 34.8333 28.1666 34.8333H26H26.2253C25.1488 34.8335 24.0892 34.5663 23.1415 34.0558C22.1938 33.5453 21.3877 32.8074 20.7956 31.9083C20.7246 31.8002 20.6538 31.6918 20.5833 31.5833C20.2453 31.0644 19.059 28.9963 17.0235 25.378C16.8159 25.0092 16.7605 24.5739 16.869 24.1648C16.9774 23.7558 17.2411 23.4051 17.6041 23.1875C17.9907 22.9555 18.4438 22.8594 18.8913 22.9143C19.3388 22.9693 19.7551 23.1722 20.0741 23.4908L21.6666 25.0833" stroke="currentColor" strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CommentIcon() {
  return (
    <svg aria-hidden viewBox="12 14 24 22" className="size-6" fill="none">
      <path
        d="M15.25 32.6666L16.6583 28.4416C14.1407 24.7182 15.1135 19.9136 18.9333 17.2031C22.7532 14.4937 28.2392 14.7158 31.7654 17.7231C35.2917 20.7315 35.7683 25.5946 32.8802 29.0992C29.992 32.6038 24.6306 33.6654 20.3417 31.5833L15.25 32.6666Z"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ScribbleIcon() {
  return (
    <svg aria-hidden viewBox="13 13 23 23" className="size-6" fill="none">
      <path d="M16.3333 32.6667H20.6666L32.0416 21.2917C32.3261 21.0072 32.5518 20.6694 32.7058 20.2976C32.8598 19.9259 32.939 19.5274 32.939 19.125C32.939 18.7227 32.8598 18.3242 32.7058 17.9525C32.5518 17.5807 32.3261 17.2429 32.0416 16.9584C31.7571 16.6738 31.4193 16.4481 31.0475 16.2942C30.6758 16.1402 30.2773 16.0609 29.8749 16.0609C29.4725 16.0609 29.0741 16.1402 28.7023 16.2942C28.3306 16.4481 27.9928 16.6738 27.7083 16.9584L16.3333 28.3334V32.6667Z" stroke="currentColor" strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26.625 18.0416L30.9583 22.375" stroke="currentColor" strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LikeIcon() {
  return (
    <svg aria-hidden viewBox="13 11 25 24" className="size-6" fill="none">
      <path
        d="M20.1667 21.8333V28.8333M20.1667 21.8333H16.6667C16.3572 21.8333 16.0605 21.9562 15.8417 22.175C15.6229 22.3938 15.5 22.6905 15.5 23V31.1666C15.5 31.476 15.6229 31.7728 15.8417 31.9916C16.0605 32.2104 16.3572 32.3333 16.6667 32.3333H19C19.3094 32.3333 19.6062 32.2104 19.825 31.9916C20.0438 31.7728 20.1667 31.476 20.1667 31.1666V28.8333M20.1667 21.8333C21.4043 21.8333 22.5913 21.3416 23.4665 20.4665C24.3417 19.5913 24.8333 18.4043 24.8333 17.1666V16C24.8333 15.3811 25.0792 14.7876 25.5168 14.35C25.9543 13.9125 26.5478 13.6666 27.1667 13.6666C27.7855 13.6666 28.379 13.9125 28.8166 14.35C29.2542 14.7876 29.5 15.3811 29.5 16V21.8333H33C33.6188 21.8333 34.2123 22.0791 34.6499 22.5167C35.0875 22.9543 35.3333 23.5478 35.3333 24.1666L34.1667 30C33.9989 30.7157 33.6806 31.3302 33.2598 31.7511C32.8389 32.1719 32.3383 32.3763 31.8333 32.3333H23.6667C22.7384 32.3333 21.8482 31.9645 21.1918 31.3082C20.5354 30.6518 20.1667 29.7615 20.1667 28.8333"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg aria-hidden viewBox="12 20 20 8" className="size-6" fill="none">
      <path d="M14.4167 24H29.5834" stroke="currentColor" strokeWidth="1.95" strokeLinecap="round" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg aria-hidden viewBox="12 14 20 20" className="size-6" fill="none">
      <path d="M22 16.4166V31.5833" stroke="currentColor" strokeWidth="1.95" strokeLinecap="round" />
      <path d="M14.4167 24H29.5834" stroke="currentColor" strokeWidth="1.95" strokeLinecap="round" />
    </svg>
  );
}
