"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icon";
import { TextArea, TextField } from "@/components/ui/TextField";
import { connector, placeComposer, type Box } from "@/lib/comments/placement";
import { siteCopy } from "@/lib/copy";
import type { HomeTool } from "./FloatingToolbar";
import { ReactionPile, type ReactionKind } from "./ReactionPile";

export type CommentPin = {
  id: string;
  sectionId: string;
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
};

type Draft = {
  sectionId: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

type Stroke = {
  color: string;
  size: number;
  points: Array<{ x: number; y: number }>;
};

const PEN_COLORS = ["#0d99ff", "#8057d5", "#8a3434", "#171719"];
const DEFAULT_WIDTH = 0.24;
const DEFAULT_HEIGHT = 0.16;

export function VisitorTools({
  tool,
  onTool,
  reactions,
}: {
  tool: HomeTool;
  onTool: (tool: HomeTool) => void;
  reactions: Array<{ id: string; kind: ReactionKind; x: number }>;
}) {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [pins, setPins] = useState<CommentPin[]>([]);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [posting, setPosting] = useState(false);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [color, setColor] = useState(PEN_COLORS[0]);
  const [size, setSize] = useState(2);
  const [notice, setNotice] = useState<string | null>(null);
  const [selecting, setSelecting] = useState<Draft | null>(null);
  const [keyboardArea, setKeyboardArea] = useState<Draft | null>(null);
  const dragStart = useRef<{
    x: number;
    y: number;
    sectionId: string;
    clientX: number;
    clientY: number;
    lastY: number;
    scrolling: boolean;
  } | null>(null);
  const keyboardAreaRef = useRef<Draft | null>(null);
  const draftRef = useRef<Draft | null>(null);
  const drawing = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    keyboardAreaRef.current = keyboardArea;
    draftRef.current = draft;
  }, [draft, keyboardArea]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (draft) {
        setDraft(null);
        setError(null);
        return;
      }
      setSelecting(null);
      setKeyboardArea(null);
      if (tool !== "select") onTool("select");
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [draft, onTool, tool]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      paint(canvas, strokes);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [strokes, tool]);

  useEffect(() => {
    document.body.dataset.homeTool = tool;
    return () => {
      delete document.body.dataset.homeTool;
    };
  }, [tool]);

  const openDraft = (next: Draft) => {
    setDraft(next);
    setSelecting(null);
    setKeyboardArea(next);
    setText("");
    setName("");
    setEmail("");
    setError(null);
  };

  useEffect(() => {
    if (tool !== "comment") return;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-comment-section]"),
    );
    sections.forEach((section) => {
      section.tabIndex = 0;
    });
    const first = sections.find((section) => {
      const rect = section.getBoundingClientRect();
      return rect.bottom > 80 && rect.top < window.innerHeight - 80;
    });

    const onFocus = (event: FocusEvent) => {
      const section = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-comment-section]",
      );
      if (!section?.dataset.commentSection || draftRef.current) return;
      setKeyboardArea((current) =>
        current?.sectionId === section.dataset.commentSection
          ? current
          : defaultArea(section.dataset.commentSection ?? "", 0.5, 0.42),
      );
    };

    const onKey = (event: KeyboardEvent) => {
      if (draftRef.current) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [role='dialog']")) return;
      const currentArea = keyboardAreaRef.current;
      const section =
        target?.closest<HTMLElement>("[data-comment-section]") ??
        document.querySelector<HTMLElement>(
          `[data-comment-section="${currentArea?.sectionId ?? ""}"]`,
        );
      if (!section?.dataset.commentSection) return;

      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDraft(currentArea ?? defaultArea(section.dataset.commentSection, 0.5, 0.42));
        return;
      }

      const arrows = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
      if (!arrows.includes(event.key)) return;
      event.preventDefault();
      const current = currentArea ?? defaultArea(section.dataset.commentSection, 0.5, 0.42);
      const step = event.shiftKey ? 0.03 : 0.02;
      const next = { ...current, sectionId: section.dataset.commentSection };
      if (event.shiftKey) {
        if (event.key === "ArrowRight") next.width = clamp(next.width + step, 0.08, 1 - next.x);
        if (event.key === "ArrowLeft") next.width = clamp(next.width - step, 0.08, 1 - next.x);
        if (event.key === "ArrowDown") next.height = clamp(next.height + step, 0.08, 1 - next.y);
        if (event.key === "ArrowUp") next.height = clamp(next.height - step, 0.08, 1 - next.y);
      } else {
        if (event.key === "ArrowRight") next.x = clamp(next.x + step, 0, 1 - next.width);
        if (event.key === "ArrowLeft") next.x = clamp(next.x - step, 0, 1 - next.width);
        if (event.key === "ArrowDown") next.y = clamp(next.y + step, 0, 1 - next.height);
        if (event.key === "ArrowUp") next.y = clamp(next.y - step, 0, 1 - next.height);
      }
      setKeyboardArea(next);
    };

    window.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
    first?.focus({ preventScroll: true });
    return () => {
      sections.forEach((section) => {
        section.removeAttribute("tabindex");
      });
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocus);
    };
  }, [tool]);

  const sectionFromPoint = (clientX: number, clientY: number) => {
    const node = document
      .elementsFromPoint(clientX, clientY)
      .map((element) => element.closest<HTMLElement>("[data-comment-section]"))
      .find(Boolean);
    if (!node) return null;
    const rect = node.getBoundingClientRect();
    return {
      sectionId: node.dataset.commentSection ?? "",
      rect,
      x: clamp((clientX - rect.left) / rect.width),
      y: clamp((clientY - rect.top) / rect.height),
    };
  };

  const onOverlayPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button, a, input, textarea, label")) {
      return;
    }
    if (tool !== "comment") return;
    const hit = sectionFromPoint(event.clientX, event.clientY);
    if (!hit) {
      setNotice(siteCopy.commentUnsupported);
      return;
    }
    dragStart.current = {
      x: hit.x,
      y: hit.y,
      sectionId: hit.sectionId,
      clientX: event.clientX,
      clientY: event.clientY,
      lastY: event.clientY,
      scrolling: false,
    };
    setSelecting({
      sectionId: hit.sectionId,
      x: hit.x,
      y: hit.y,
      width: 0.02,
      height: 0.02,
    });
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onOverlayPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (tool !== "comment" || !dragStart.current) return;
    const start = dragStart.current;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    if (
      event.pointerType === "touch" &&
      !start.scrolling &&
      Math.hypot(dx, dy) > 10 &&
      Math.abs(dy) > Math.abs(dx) * 1.25
    ) {
      start.scrolling = true;
      setSelecting(null);
    }
    if (start.scrolling) {
      window.scrollBy(0, start.lastY - event.clientY);
      start.lastY = event.clientY;
      return;
    }
    const hit = sectionFromPoint(event.clientX, event.clientY);
    if (!hit || hit.sectionId !== start.sectionId) return;
    setSelecting({
      sectionId: start.sectionId,
      x: Math.min(start.x, hit.x),
      y: Math.min(start.y, hit.y),
      width: Math.max(0.02, Math.abs(hit.x - start.x)),
      height: Math.max(0.02, Math.abs(hit.y - start.y)),
    });
  };

  const onOverlayPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (tool !== "comment" || !dragStart.current) return;
    const start = dragStart.current;
    dragStart.current = null;
    setSelecting(null);
    if (start.scrolling) return;
    const hit = sectionFromPoint(event.clientX, event.clientY);
    const moved = Math.hypot(event.clientX - start.clientX, event.clientY - start.clientY);
    if (!hit || hit.sectionId !== start.sectionId || moved < 8) {
      openDraft(defaultArea(start.sectionId, start.x, start.y));
      return;
    }
    const x = Math.min(start.x, hit.x);
    const y = Math.min(start.y, hit.y);
    const width = Math.max(0.08, Math.abs(hit.x - start.x));
    const height = Math.max(0.08, Math.abs(hit.y - start.y));
    openDraft({
      sectionId: start.sectionId,
      x: Math.min(x, 1 - width),
      y: Math.min(y, 1 - height),
      width,
      height,
    });
  };

  const submit = async () => {
    if (!draft) return;
    if (!text.trim()) {
      setError(siteCopy.commentMissing);
      return;
    }
    if (text.trim().length > 1000) {
      setError(siteCopy.commentTooLong);
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(siteCopy.commentEmailInvalid);
      return;
    }
    setPosting(true);
    setError(null);
    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page: window.location.pathname || "/",
          sectionId: draft.sectionId,
          x: draft.x,
          y: draft.y,
          width: draft.width,
          height: draft.height,
          text: text.trim(),
          name: name.trim() || undefined,
          email: email.trim(),
          website,
        }),
      });
      if (response.status === 429) {
        setError(siteCopy.commentRateLimit);
        return;
      }
      if (!response.ok) {
        setError(siteCopy.commentFailed);
        return;
      }
      setPins((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          sectionId: draft.sectionId,
          x: draft.x,
          y: draft.y,
          width: draft.width,
          height: draft.height,
          text: text.trim(),
        },
      ]);
      setDraft(null);
      setKeyboardArea(null);
      onTool("select");
    } catch {
      setError(siteCopy.commentFailed);
    } finally {
      setPosting(false);
    }
  };

  const startStroke = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    drawing.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    setStrokes((current) => [
      ...current,
      { color, size, points: [{ x: event.clientX, y: event.clientY }] },
    ]);
  };

  const moveStroke = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    setStrokes((current) => {
      const next = current.slice();
      const last = next[next.length - 1];
      if (!last) return current;
      next[next.length - 1] = {
        ...last,
        points: [...last.points, { x: event.clientX, y: event.clientY }],
      };
      return next;
    });
  };

  const endStroke = () => {
    drawing.current = false;
  };

  const interactive = tool === "comment";
  const visibleArea =
    draft ?? selecting ?? (tool === "comment" ? keyboardArea : null);

  const latestReaction = reactions.at(-1);
  const reactionNotice = latestReaction
    ? latestReaction.kind === "like"
      ? siteCopy.likeSaved
      : siteCopy.nerdSaved
    : null;

  return (
    <>
      {interactive ? (
        <div
          className="fixed inset-0 z-30 touch-none"
          onPointerDown={onOverlayPointerDown}
          onPointerMove={onOverlayPointerMove}
          onPointerUp={onOverlayPointerUp}
          onPointerCancel={() => {
            dragStart.current = null;
            setSelecting(null);
          }}
          onWheel={(event) => {
            window.scrollBy(event.deltaX, event.deltaY);
          }}
        />
      ) : null}

      {tool === "scribble" ? (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 z-30 h-dvh w-screen touch-none"
          aria-label={siteCopy.scribbleHelp}
          onPointerDown={startStroke}
          onPointerMove={moveStroke}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
        />
      ) : strokes.length > 0 ? (
        <canvas
          ref={canvasRef}
          className="pointer-events-none fixed inset-0 z-20 h-dvh w-screen"
          aria-hidden
        />
      ) : null}

      <PinLayer pins={pins} draft={visibleArea} selecting={Boolean(selecting)} />

      <ReactionPile drops={reactions} />

      {tool === "comment" && !draft ? (
        <div className="pointer-events-none fixed left-1/2 top-[calc(var(--navbar-height)+10px)] z-40 w-[min(100%-24px,460px)] -translate-x-1/2 text-center text-[12px] text-[var(--canvas-comment)]">
          <p>{siteCopy.commentHint}</p>
          <p className="sr-only">{siteCopy.commentKeyboardHint}</p>
        </div>
      ) : null}
      {notice || reactionNotice ? (
        <p className="sr-only" role="status">
          {notice ?? reactionNotice}
        </p>
      ) : null}

      {draft ? (
        <CommentComposer
          draft={draft}
          text={text}
          name={name}
          email={email}
          website={website}
          error={error}
          posting={posting}
          onText={setText}
          onName={setName}
          onEmail={setEmail}
          onWebsite={setWebsite}
          onCancel={() => setDraft(null)}
          onSubmit={submit}
        />
      ) : null}

      {tool === "scribble" ? (
        <div className="fixed bottom-[5.5rem] left-1/2 z-40 flex max-w-[calc(100vw-16px)] -translate-x-1/2 items-center gap-2 overflow-x-auto rounded-[14px] border border-[var(--color-border)] bg-white px-3 py-2 shadow-[var(--shadow-toolbar)]">
          <span className="text-[13px] font-medium">{siteCopy.scribblePen}</span>
          {PEN_COLORS.map((pen) => (
            <button
              key={pen}
              type="button"
              aria-label={`Pen ${pen}`}
              aria-pressed={color === pen}
              className="size-5 rounded-full border border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
              style={{
                background: pen,
                boxShadow: color === pen ? "0 0 0 2px #171719" : undefined,
              }}
              onClick={() => setColor(pen)}
            />
          ))}
          <label className="flex items-center gap-1 text-[13px]">
            <span className="sr-only">{siteCopy.scribbleSize}</span>
            <select
              aria-label={siteCopy.scribbleSize}
              className="rounded-md border border-[var(--color-border)] px-1 py-1"
              value={size}
              onChange={(event) => setSize(Number(event.target.value))}
            >
              <option value={2}>2 px</option>
              <option value={4}>4 px</option>
              <option value={8}>8 px</option>
            </select>
          </label>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setStrokes((current) => current.slice(0, -1))}
          >
            {siteCopy.scribbleUndo}
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setStrokes([])}>
            {siteCopy.scribbleClear}
          </Button>
          <Button size="sm" onClick={() => onTool("select")}>
            {siteCopy.scribbleDone}
          </Button>
        </div>
      ) : null}

      {tool === "scribble" ? (
        <p className="pointer-events-none fixed left-4 top-[calc(var(--navbar-height)+12px)] z-40 text-[12px] text-[var(--color-ink)] md:left-7">
          <span className="md:hidden">{siteCopy.scribbleHelpMobile}</span>
          <span className="hidden md:inline">{siteCopy.scribbleHelp}</span>
        </p>
      ) : null}
    </>
  );
}

function PinLayer({
  pins,
  draft,
  selecting = false,
}: {
  pins: CommentPin[];
  draft: Draft | null;
  selecting?: boolean;
}) {
  const [boxes, setBoxes] = useState<
    Array<CommentPin & { left: number; top: number; boxW: number; boxH: number; draft: boolean }>
  >([]);

  useEffect(() => {
    const update = () => {
      const items = draft ? [...pins, { ...draft, id: "draft", text: "" }] : pins;
      setBoxes(
        items.flatMap((pin) => {
          const section = document.querySelector<HTMLElement>(
            `[data-comment-section="${pin.sectionId}"]`,
          );
          if (!section) return [];
          const rect = section.getBoundingClientRect();
          return [
            {
              ...pin,
              id: pin.id === "draft" ? "draft-selection" : pin.id,
              left: rect.left + pin.x * rect.width,
              top: rect.top + pin.y * rect.height,
              boxW: Math.max(48, pin.width * rect.width),
              boxH: Math.max(32, pin.height * rect.height),
              draft: pin.id === "draft",
            },
          ];
        }),
      );
    };
    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [draft, pins]);

  return (
    <>
      {boxes.map((pin, index) => (
        <div
          key={pin.id}
          className="pointer-events-none fixed z-30"
          style={{ left: pin.left, top: pin.top }}
        >
          {pin.draft ? (
            <span
              key="draft-selection"
              className="comment-selection absolute"
              style={{ width: pin.boxW, height: pin.boxH }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/comment-area-selection.svg"
                alt=""
                className="absolute inset-0 h-full w-full"
              />
              <span className="comment-shimmer-sweep" />
              <span className="absolute -right-3 -top-3 flex size-7 items-center justify-center rounded-full bg-[var(--canvas-comment)] text-[12px] font-semibold text-white">
                {pins.length + 1}
              </span>
              {selecting ? <span className="sr-only">Selecting comment area</span> : null}
            </span>
          ) : (
            <>
              <span className="flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--canvas-comment)] text-[12px] font-semibold text-white">
                {index + 1}
              </span>
              <span className="absolute left-4 top-3 whitespace-nowrap rounded-md bg-[var(--canvas-comment)] px-2 py-1 text-[12px] text-white">
                <span className="inline-flex items-center gap-1">
                  {siteCopy.commentSent}
                  <CheckIcon />
                </span>
              </span>
            </>
          )}
        </div>
      ))}
    </>
  );
}

function CommentComposer({
  draft,
  text,
  name,
  email,
  website,
  error,
  posting,
  onText,
  onName,
  onEmail,
  onWebsite,
  onCancel,
  onSubmit,
}: {
  draft: Draft;
  text: string;
  name: string;
  email: string;
  website: string;
  error: string | null;
  posting: boolean;
  onText: (value: string) => void;
  onName: (value: string) => void;
  onEmail: (value: string) => void;
  onWebsite: (value: string) => void;
  onCancel: () => void;
  onSubmit: () => void;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const scrolledDraft = useRef<string | null>(null);
  const [place, setPlace] = useState({
    left: 16,
    top: 120,
    sheet: false,
    boxW: 300,
    boxH: 420,
    area: { left: 16, top: 120, width: 120, height: 80 } as Box,
  });

  useEffect(() => {
    const update = () => {
      const section = document.querySelector<HTMLElement>(
        `[data-comment-section="${draft.sectionId}"]`,
      );
      const rect = section?.getBoundingClientRect();
      const area = rect
        ? {
            left: rect.left + draft.x * rect.width,
            top: rect.top + draft.y * rect.height,
            width: Math.max(48, draft.width * rect.width),
            height: Math.max(32, draft.height * rect.height),
          }
        : { left: 16, top: 120, width: 120, height: 80 };
      const mobile = window.innerWidth < 768;
      const boxW = mobile ? window.innerWidth - 24 : Math.min(300, window.innerWidth - 24);
      const boxH = formRef.current?.offsetHeight ?? (mobile ? 360 : 420);
      const navbar = Number.parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--navbar-height"),
      ) || 68;
      const next = placeComposer({
        area,
        boxW,
        boxH,
        vw: window.innerWidth,
        vh: window.innerHeight,
        topReserve: navbar + 8,
        bottomReserve: 88,
        mobile,
      });
      const draftKey = `${draft.sectionId}:${draft.x}:${draft.y}:${draft.width}:${draft.height}`;
      if (Math.abs(next.scrollY) > 2 && scrolledDraft.current !== draftKey) {
        scrolledDraft.current = draftKey;
        window.scrollBy({
          top: next.scrollY,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        });
      }
      setPlace({
        left: next.left,
        top: next.top,
        sheet: next.sheet,
        boxW,
        boxH,
        area,
      });
    };
    update();
    const observer = new ResizeObserver(update);
    if (formRef.current) observer.observe(formRef.current);
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [draft]);

  useEffect(() => {
    formRef.current?.querySelector("textarea")?.focus();
  }, [draft]);

  const line = connector(place.area, {
    left: place.left,
    top: place.top,
    width: place.boxW,
    height: place.boxH,
  });

  return (
    <>
      <svg className="pointer-events-none fixed inset-0 z-[55] h-dvh w-screen" aria-hidden>
        <line
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          stroke="#8057d5"
          strokeWidth="1.5"
        />
        <circle cx={line.x1} cy={line.y1} r="3.5" fill="#8057d5" />
      </svg>
      <form
        ref={formRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="comment-composer-title"
        className={`fixed z-[60] rounded-[12px] border border-[var(--color-border)] bg-white p-3 shadow-lg ${
          place.sheet ? "inset-x-3 w-auto" : "w-[min(300px,calc(100vw-24px))]"
        }`}
        style={
          place.sheet
            ? { top: place.top, maxHeight: "calc(100dvh - 120px)", overflow: "auto" }
            : { left: place.left, top: place.top }
        }
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <div className="mb-2 flex items-start justify-between gap-2">
          <div>
            <h2 id="comment-composer-title" className="text-[15px] font-semibold">
              {siteCopy.commentTitle}
            </h2>
            <p className="text-[12px] text-[var(--color-muted-text)]">{siteCopy.commentPinned}</p>
          </div>
          <button
            type="button"
            className="text-[18px] leading-none"
            aria-label={siteCopy.commentClose}
            onClick={onCancel}
          >
            ×
          </button>
        </div>
        <TextArea
          label={siteCopy.commentLabel}
          placeholder={siteCopy.commentPlaceholder}
          value={text}
          onChange={(event) => onText(event.target.value)}
          error={error ?? undefined}
        />
        <div className="mt-2 grid gap-2">
          <TextField
            label={siteCopy.commentName}
            placeholder={siteCopy.commentNamePlaceholder}
            value={name}
            onChange={(event) => onName(event.target.value)}
          />
          <TextField
            label={siteCopy.commentEmail}
            placeholder={siteCopy.commentEmailPlaceholder}
            hint={siteCopy.commentEmailHelp}
            value={email}
            onChange={(event) => onEmail(event.target.value)}
          />
        </div>
        <label className="sr-only">
          Company
          <input
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => onWebsite(event.target.value)}
          />
        </label>
        <p className="mt-2 text-[12px] leading-4 text-[var(--color-muted-text)]">
          {siteCopy.commentGoesTo}
        </p>
        <p className="mt-1 text-[12px] leading-4 text-[var(--color-muted-text)]">
          {siteCopy.commentNote}
        </p>
        <div className="mt-3 flex justify-end gap-2">
          <Button type="button" variant="secondary" size="sm" onClick={onCancel}>
            {siteCopy.commentCancel}
          </Button>
          <Button type="submit" size="sm" loading={posting}>
            {posting ? siteCopy.commentPosting : siteCopy.commentPost}
          </Button>
        </div>
      </form>
    </>
  );
}

function paint(canvas: HTMLCanvasElement, strokes: Stroke[]) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const ratio = window.devicePixelRatio || 1;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.lineCap = "round";
  context.lineJoin = "round";
  for (const stroke of strokes) {
    if (stroke.points.length < 2) continue;
    context.strokeStyle = stroke.color;
    context.lineWidth = stroke.size;
    context.beginPath();
    context.moveTo(stroke.points[0].x, stroke.points[0].y);
    for (const point of stroke.points.slice(1)) context.lineTo(point.x, point.y);
    context.stroke();
  }
}

function defaultArea(sectionId: string, x: number, y: number): Draft {
  return {
    sectionId,
    x: Math.min(clamp(x - DEFAULT_WIDTH / 2), 1 - DEFAULT_WIDTH),
    y: Math.min(clamp(y - DEFAULT_HEIGHT / 2), 1 - DEFAULT_HEIGHT),
    width: DEFAULT_WIDTH,
    height: DEFAULT_HEIGHT,
  };
}

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}
