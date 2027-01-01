"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Button } from "@/components/ui/Button";
import { TextArea, TextField } from "@/components/ui/TextField";
import { siteCopy } from "@/lib/copy";
import type { HomeTool } from "./FloatingToolbar";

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

export function VisitorTools({
  tool,
  onTool,
}: {
  tool: HomeTool;
  onTool: (tool: HomeTool) => void;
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
  const [reactions, setReactions] = useState<
    Array<{ id: string; kind: "like" | "nerd"; x: number; y: number }>
  >([]);
  const [scrollY, setScrollY] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);
  const dragStart = useRef<{ x: number; y: number; sectionId: string } | null>(null);
  const drawing = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setDraft(null);
      setError(null);
      if (tool !== "select") onTool("select");
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onTool, tool]);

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
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.dataset.homeTool = tool;
    return () => {
      delete document.body.dataset.homeTool;
    };
  }, [tool]);

  useEffect(() => {
    if (tool !== "comment") return;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-comment-section]"),
    );
    sections.forEach((section) => {
      section.tabIndex = 0;
    });
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Enter") return;
      const section = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-comment-section]",
      );
      if (!section?.dataset.commentSection) return;
      event.preventDefault();
      setDraft({
        sectionId: section.dataset.commentSection,
        x: 0.5,
        y: 0.4,
        width: 0.24,
        height: 0.16,
      });
      setText("");
      setName("");
      setEmail("");
      setError(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      sections.forEach((section) => {
        section.removeAttribute("tabindex");
      });
      window.removeEventListener("keydown", onKey);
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

  const openDraft = (next: Draft) => {
    setDraft(next);
    setText("");
    setName("");
    setEmail("");
    setError(null);
  };

  const onOverlayPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button, a, input, textarea, label")) {
      return;
    }
    if (tool === "comment") {
      const hit = sectionFromPoint(event.clientX, event.clientY);
      if (!hit) {
        setNotice(siteCopy.commentUnsupported);
        return;
      }
      dragStart.current = { x: hit.x, y: hit.y, sectionId: hit.sectionId };
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (tool === "like" || tool === "nerd") {
      setReactions((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          kind: tool,
          x: event.clientX,
          y: event.clientY + window.scrollY,
        },
      ]);
      setNotice(tool === "like" ? siteCopy.likeSaved : siteCopy.nerdSaved);
      onTool("select");
    }
  };

  const onOverlayPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (tool !== "comment" || !dragStart.current) return;
    const hit = sectionFromPoint(event.clientX, event.clientY);
    const start = dragStart.current;
    dragStart.current = null;
    if (!hit || hit.sectionId !== start.sectionId) {
      openDraft({
        sectionId: start.sectionId,
        x: start.x,
        y: start.y,
        width: 0.28,
        height: 0.18,
      });
      return;
    }
    const x = Math.min(start.x, hit.x);
    const y = Math.min(start.y, hit.y);
    const width = Math.max(0.08, Math.abs(hit.x - start.x));
    const height = Math.max(0.08, Math.abs(hit.y - start.y));
    openDraft({ sectionId: start.sectionId, x, y, width, height });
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
          page: "/",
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

  const interactive = tool === "comment" || tool === "like" || tool === "nerd";

  return (
    <>
      {interactive ? (
        <div
          className="fixed inset-0 z-30 touch-none"
          onPointerDown={onOverlayPointerDown}
          onPointerUp={onOverlayPointerUp}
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

      <PinLayer pins={pins} draft={draft} />

      {reactions.map((reaction) => (
        <span
          key={reaction.id}
          className="pointer-events-none fixed z-30 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--color-border)] bg-white px-2 py-1 text-[13px] shadow-sm"
          style={{ left: reaction.x, top: reaction.y - scrollY }}
        >
          {reaction.kind === "like" ? "👍" : "nerd"}
        </span>
      ))}

      {tool === "comment" && !draft ? (
        <p className="pointer-events-none fixed bottom-24 left-1/2 z-40 -translate-x-1/2 text-[12px] text-[var(--canvas-comment)]">
          {siteCopy.commentHint}
        </p>
      ) : null}
      {tool === "like" || tool === "nerd" ? (
        <p className="pointer-events-none fixed bottom-24 left-1/2 z-40 -translate-x-1/2 px-4 text-center text-[12px] text-[var(--color-muted-text)]">
          {siteCopy.reactionHint}
        </p>
      ) : null}
      {notice ? (
        <p className="sr-only" role="status">
          {notice}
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
        <p className="pointer-events-none fixed left-4 top-[calc(var(--navbar-height)+12px)] z-40 text-[12px] text-[var(--canvas-selection)] md:left-7">
          <span className="md:hidden">{siteCopy.scribbleHelpMobile}</span>
          <span className="hidden md:inline">{siteCopy.scribbleHelp}</span>
        </p>
      ) : null}
    </>
  );
}

function PinLayer({ pins, draft }: { pins: CommentPin[]; draft: Draft | null }) {
  const [boxes, setBoxes] = useState<
    Array<CommentPin & { left: number; top: number; boxW: number; boxH: number; draft: boolean }>
  >([]);

  useEffect(() => {
    const update = () => {
      const items = draft ? [...pins, { ...draft, id: "draft", text: "" }] : pins;
      setBoxes(
        items.flatMap((pin, index) => {
          const section = document.querySelector<HTMLElement>(
            `[data-comment-section="${pin.sectionId}"]`,
          );
          if (!section) return [];
          const rect = section.getBoundingClientRect();
          return [
            {
              ...pin,
              id: pin.id === "draft" ? `draft-${index}` : pin.id,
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
          <span className="flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--canvas-comment)] text-[12px] font-semibold text-white">
            {pin.draft ? pins.length + 1 : index + 1}
          </span>
          {pin.draft ? (
            <span
              className="absolute border border-dashed border-[var(--canvas-comment)]"
              style={{ width: pin.boxW, height: pin.boxH }}
            />
          ) : (
            <span className="absolute left-4 top-3 whitespace-nowrap rounded-md bg-[var(--canvas-comment)] px-2 py-1 text-[12px] text-white">
              {siteCopy.commentSent}
            </span>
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
  const [place, setPlace] = useState({ left: 16, top: 120 });
  useEffect(() => {
    const update = () => {
      const section = document.querySelector<HTMLElement>(
        `[data-comment-section="${draft.sectionId}"]`,
      );
      const rect = section?.getBoundingClientRect();
      setPlace({
        left: rect
          ? Math.min(window.innerWidth - 320, Math.max(12, rect.left + draft.x * rect.width))
          : 16,
        top: rect
          ? Math.min(window.innerHeight - 460, Math.max(80, rect.top + draft.y * rect.height + 16))
          : 120,
      });
    };
    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [draft]);

  return (
    <form
      className="fixed z-[60] w-[min(300px,calc(100vw-24px))] rounded-[12px] border border-[var(--color-border)] bg-white p-3 shadow-lg"
      style={{ left: place.left, top: place.top }}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <div>
          <h2 className="text-[15px] font-semibold">{siteCopy.commentTitle}</h2>
          <p className="text-[12px] text-[var(--color-muted-text)]">
            Pinned to {sectionName(draft.sectionId)}.
          </p>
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

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

function sectionName(id: string) {
  const names: Record<string, string> = {
    hero: "Home / Canvas",
    scroll: "The way I work",
    about: "About me",
    homebase: "My homebase",
    projects: "Projects by me",
    playground: "Playground",
    footer: "Footer",
  };
  return names[id] ?? id;
}
