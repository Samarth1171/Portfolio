"use client";

import { useEffect, useRef, useState } from "react";
import type { Body, Engine } from "matter-js";

export type ReactionKind = "like" | "nerd";

type Piece = {
  id: string;
  kind: ReactionKind;
  body: Body;
  born: number;
  w: number;
  h: number;
};

type MatterApi = typeof import("matter-js");

type ToolbarRect = {
  left: number;
  top: number;
  width: number;
  height: number;
  radius: number;
};

const MAX_BLOCKS = 14;
const LIFE_MS = 9000;
const FADE_MS = 1200;
const LIKE = { w: 84, h: 84 };
const NERD = { w: 128, h: 64 };

let matterLoader: Promise<MatterApi> | null = null;

function loadMatter() {
  matterLoader ??= import("matter-js").then((mod) => {
    const loaded = mod as MatterApi & { default?: MatterApi };
    return loaded.default ?? loaded;
  });
  return matterLoader;
}

export function ReactionPile({
  drops,
}: {
  drops: Array<{ id: string; kind: ReactionKind; x: number }>;
}) {
  const [pieces, setPieces] = useState<Array<{ id: string; kind: ReactionKind; w: number; h: number }>>(
    [],
  );
  const nodes = useRef(new Map<string, HTMLDivElement>());
  const piecesRef = useRef<Piece[]>([]);
  const seen = useRef(new Set<string>());
  const engineRef = useRef<Engine | null>(null);
  const matterRef = useRef<MatterApi | null>(null);
  const toolbarBodyRef = useRef<Body | null>(null);
  const toolbarRectRef = useRef<ToolbarRect | null>(null);
  const markBodyRef = useRef<Body | null>(null);
  const markKeyRef = useRef("");
  const markListenRef = useRef(false);
  const reduced = useRef(false);
  const lastSpawnX = useRef<number | null>(null);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    const fresh = drops.filter((drop) => !seen.current.has(drop.id));
    if (fresh.length === 0) return;
    fresh.forEach((drop) => seen.current.add(drop.id));

    let cancelled = false;
    void (async () => {
      const Matter = matterRef.current ?? (await loadMatter());
      if (cancelled) return;
      matterRef.current = Matter;
      const engine = engineRef.current ?? Matter.Engine.create({ gravity: { x: 0, y: 1.05 } });
      engineRef.current = engine;
      syncToolbarBody(Matter, engine, toolbarBodyRef, toolbarRectRef);
      syncMarkBody(Matter, engine, markBodyRef, markKeyRef);
      if (!markListenRef.current) {
        markListenRef.current = true;
        Matter.Events.on(engine, "collisionStart", (event) => {
          const mark = markBodyRef.current;
          if (!mark) return;
          const hit = event.pairs.some((pair) => pair.bodyA === mark || pair.bodyB === mark);
          if (hit) window.dispatchEvent(new Event("name-mark-hit"));
        });
      }

      const now = performance.now();
      for (const drop of fresh) {
        const size = drop.kind === "like" ? LIKE : NERD;
        const margin = size.w / 2 + 16;
        const minX = margin;
        const maxX = Math.max(minX, window.innerWidth - margin);
        let x = minX + Math.random() * (maxX - minX);
        if (lastSpawnX.current != null && Math.abs(x - lastSpawnX.current) < Math.min(140, (maxX - minX) * 0.22)) {
          const shift = (maxX - minX) * (0.28 + Math.random() * 0.35);
          x = x + (x < (minX + maxX) / 2 ? shift : -shift);
          x = clamp(x, minX, maxX);
        }
        lastSpawnX.current = x;
        const toolbar = toolbarRectRef.current;
        const startY = reduced.current
          ? (toolbar ? toolbar.top - size.h / 2 - 4 : window.innerHeight - 180)
          : -(48 + Math.random() * 120);
        const body =
          drop.kind === "like"
            ? likeBody(Matter, x, startY)
            : Matter.Bodies.rectangle(x, startY, size.w, size.h, bodyOptions(18));
        if (!reduced.current) {
          Matter.Body.setVelocity(body, {
            x: (Math.random() - 0.5) * 4.2,
            y: 0.6 + Math.random() * 1.8,
          });
          Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.42);
          Matter.Body.setAngle(body, (Math.random() - 0.5) * 0.9);
        } else {
          Matter.Body.setStatic(body, true);
        }
        Matter.Composite.add(engine.world, body);
        piecesRef.current.push({
          id: drop.id,
          kind: drop.kind,
          body,
          born: now,
          w: size.w,
          h: size.h,
        });
      }

      while (piecesRef.current.length > MAX_BLOCKS) {
        const oldest = piecesRef.current.shift();
        if (oldest) Matter.Composite.remove(engine.world, oldest.body);
      }
      setPieces(
        piecesRef.current.map((piece) => ({
          id: piece.id,
          kind: piece.kind,
          w: piece.w,
          h: piece.h,
        })),
      );
    })();

    return () => {
      cancelled = true;
    };
  }, [drops]);

  useEffect(() => {
    if (pieces.length === 0) return;
    let frame = 0;
    let last = performance.now();

    const tick = (time: number) => {
      const Matter = matterRef.current;
      const engine = engineRef.current;
      if (!Matter || !engine) {
        frame = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min(32, time - last);
      last = time;
      syncToolbarBody(Matter, engine, toolbarBodyRef, toolbarRectRef);
      syncMarkBody(Matter, engine, markBodyRef, markKeyRef);
      if (!reduced.current) Matter.Engine.update(engine, dt);

      const alive: Piece[] = [];
      for (const piece of piecesRef.current) {
        const age = time - piece.born;
        const gone =
          piece.body.position.y - piece.h / 2 > window.innerHeight + 48 ||
          piece.body.position.x + piece.w / 2 < -48 ||
          piece.body.position.x - piece.w / 2 > window.innerWidth + 48;
        if (age >= LIFE_MS || gone) {
          Matter.Composite.remove(engine.world, piece.body);
          continue;
        }
        alive.push(piece);
        const node = nodes.current.get(piece.id);
        if (!node) continue;
        const opacity = age > LIFE_MS - FADE_MS ? Math.max(0, (LIFE_MS - age) / FADE_MS) : 1;
        node.style.opacity = String(opacity);
        node.style.transform = `translate(${piece.body.position.x - piece.w / 2}px, ${piece.body.position.y - piece.h / 2}px) rotate(${piece.body.angle}rad)`;
      }
      if (alive.length !== piecesRef.current.length) {
        piecesRef.current = alive;
        setPieces(alive.map((piece) => ({ id: piece.id, kind: piece.kind, w: piece.w, h: piece.h })));
      } else {
        piecesRef.current = alive;
      }
      if (alive.length > 0) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [pieces.length]);

  useEffect(() => {
    const sync = () => {
      const Matter = matterRef.current;
      const engine = engineRef.current;
      if (!Matter || !engine) return;
      syncToolbarBody(Matter, engine, toolbarBodyRef, toolbarRectRef);
    };
    const toolbar = document.querySelector("[data-floating-toolbar]");
    const observer = toolbar ? new ResizeObserver(sync) : null;
    if (toolbar && observer) observer.observe(toolbar);
    window.addEventListener("resize", sync);
    window.addEventListener("scroll", sync, true);
    window.visualViewport?.addEventListener("resize", sync);
    window.visualViewport?.addEventListener("scroll", sync);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", sync);
      window.removeEventListener("scroll", sync, true);
      window.visualViewport?.removeEventListener("resize", sync);
      window.visualViewport?.removeEventListener("scroll", sync);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden>
      {pieces.map((piece) => (
        <div
          key={piece.id}
          ref={(node) => {
            if (node) nodes.current.set(piece.id, node);
            else nodes.current.delete(piece.id);
          }}
          className={
            piece.kind === "like"
              ? "absolute left-0 top-0 flex items-center justify-center"
              : "absolute left-0 top-0 flex items-center justify-center rounded-[18px] border border-[var(--color-border)] bg-white shadow-[0_10px_24px_rgba(23,23,25,0.12)]"
          }
          style={{ width: piece.w, height: piece.h }}
        >
          {piece.kind === "like" ? (
            <span
              className="block leading-none"
              style={{
                fontSize: 76,
                fontFamily:
                  '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif',
              }}
            >
              👍
            </span>
          ) : (
            <span className="font-[family-name:var(--font-display)] text-[32px] font-bold">
              nerd
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function bodyOptions(chamfer = 0) {
  return {
    restitution: 0.42,
    friction: 0.38,
    frictionStatic: 0.5,
    frictionAir: 0.012,
    density: 0.002,
    chamfer: chamfer ? { radius: chamfer } : undefined,
  };
}

function likeBody(Matter: MatterApi, x: number, y: number) {
  const options = bodyOptions();
  const palm = Matter.Bodies.circle(x, y + 10, 28, options);
  const thumb = Matter.Bodies.rectangle(x - 8, y - 18, 26, 42, {
    ...options,
    chamfer: { radius: 10 },
  });
  const cuff = Matter.Bodies.rectangle(x + 2, y + 28, 46, 18, {
    ...options,
    chamfer: { radius: 6 },
  });
  return Matter.Body.create({
    parts: [palm, thumb, cuff],
    restitution: 0.42,
    friction: 0.38,
    frictionAir: 0.012,
  });
}

function readToolbarRect(): ToolbarRect | null {
  const node = document.querySelector<HTMLElement>("[data-floating-toolbar]");
  if (!node) return null;
  const rect = node.getBoundingClientRect();
  if (rect.width < 8 || rect.height < 8) return null;
  const radius = Number.parseFloat(getComputedStyle(node).borderRadius) || 18;
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
    radius: Math.min(radius, rect.width / 2, rect.height / 2),
  };
}

function sameRect(a: ToolbarRect | null, b: ToolbarRect | null) {
  if (!a || !b) return a === b;
  return (
    Math.abs(a.left - b.left) < 0.5 &&
    Math.abs(a.top - b.top) < 0.5 &&
    Math.abs(a.width - b.width) < 0.5 &&
    Math.abs(a.height - b.height) < 0.5 &&
    Math.abs(a.radius - b.radius) < 0.5
  );
}

function syncToolbarBody(
  Matter: MatterApi,
  engine: Engine,
  bodyRef: { current: Body | null },
  rectRef: { current: ToolbarRect | null },
) {
  const next = readToolbarRect();
  if (sameRect(rectRef.current, next) && (next ? bodyRef.current : !bodyRef.current)) {
    return;
  }
  if (bodyRef.current) {
    Matter.Composite.remove(engine.world, bodyRef.current);
    bodyRef.current = null;
  }
  rectRef.current = next;
  if (!next) return;
  const body = Matter.Bodies.rectangle(
    next.left + next.width / 2,
    next.top + next.height / 2,
    next.width,
    next.height,
    {
      isStatic: true,
      friction: 0.55,
      restitution: 0.18,
      chamfer: { radius: next.radius },
    },
  );
  bodyRef.current = body;
  Matter.Composite.add(engine.world, body);
}

function syncMarkBody(
  Matter: MatterApi,
  engine: Engine,
  bodyRef: { current: Body | null },
  keyRef: { current: string },
) {
  const node = [...document.querySelectorAll<HTMLElement>("[data-name-mark]")].find((candidate) => {
    const box = candidate.getBoundingClientRect();
    return box.width > 40 && box.bottom > 0 && box.top < window.innerHeight;
  });
  const rect = node?.getBoundingClientRect();
  const visible = rect && rect.width > 40 && rect.bottom > 0 && rect.top < window.innerHeight;
  const key = visible
    ? `${Math.round(rect.left)}:${Math.round(rect.top)}:${Math.round(rect.width)}:${Math.round(rect.height)}`
    : "";
  if (key === keyRef.current && (key ? bodyRef.current : !bodyRef.current)) return;
  if (bodyRef.current) {
    Matter.Composite.remove(engine.world, bodyRef.current);
    bodyRef.current = null;
  }
  keyRef.current = key;
  if (!visible || !rect) return;
  const body = Matter.Bodies.rectangle(
    rect.left + rect.width / 2,
    rect.top + rect.height / 2,
    rect.width,
    rect.height * 0.72,
    { isStatic: true, friction: 0.4, restitution: 0.28 },
  );
  bodyRef.current = body;
  Matter.Composite.add(engine.world, body);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}
