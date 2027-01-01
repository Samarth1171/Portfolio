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
  const wallsRef = useRef<Body[]>([]);
  const reduced = useRef(false);
  const viewRef = useRef({ width: 0, height: 0 });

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
      if (wallsRef.current.length === 0) {
        wallsRef.current = makeBounds(Matter, window.innerWidth, window.innerHeight);
        Matter.Composite.add(engine.world, wallsRef.current);
        viewRef.current = { width: window.innerWidth, height: window.innerHeight };
      }

      const now = performance.now();
      for (const drop of fresh) {
        const size = drop.kind === "like" ? LIKE : NERD;
        const x = clamp(
          drop.x + (Math.random() - 0.5) * 72,
          size.w / 2 + 12,
          window.innerWidth - size.w / 2 - 12,
        );
        const body =
          drop.kind === "like"
            ? likeBody(Matter, x, reduced.current ? window.innerHeight - 180 : -70)
            : Matter.Bodies.rectangle(
                x,
                reduced.current ? window.innerHeight - 180 : -70,
                size.w,
                size.h,
                bodyOptions(18),
              );
        if (!reduced.current) {
          Matter.Body.setVelocity(body, {
            x: (Math.random() - 0.5) * 5.5,
            y: 1 + Math.random() * 1.5,
          });
          Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.28);
          Matter.Body.setAngle(body, (Math.random() - 0.5) * 0.5);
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
      if (!reduced.current) Matter.Engine.update(engine, dt);
      if (
        wallsRef.current.length === 0 ||
        viewRef.current.width !== window.innerWidth ||
        viewRef.current.height !== window.innerHeight
      ) {
        for (const wall of wallsRef.current) Matter.Composite.remove(engine.world, wall);
        wallsRef.current = makeBounds(Matter, window.innerWidth, window.innerHeight);
        Matter.Composite.add(engine.world, wallsRef.current);
        viewRef.current = { width: window.innerWidth, height: window.innerHeight };
        for (const piece of piecesRef.current) {
          Matter.Body.setPosition(piece.body, {
            x: clamp(piece.body.position.x, piece.w / 2 + 8, window.innerWidth - piece.w / 2 - 8),
            y: clamp(piece.body.position.y, piece.h / 2, window.innerHeight - 108 - piece.h / 2),
          });
        }
      }

      const alive: Piece[] = [];
      for (const piece of piecesRef.current) {
        const age = time - piece.born;
        if (age >= LIFE_MS) {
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
    const onResize = () => {
      const Matter = matterRef.current;
      const engine = engineRef.current;
      if (!Matter || !engine) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      for (const wall of wallsRef.current) Matter.Composite.remove(engine.world, wall);
      wallsRef.current = makeBounds(Matter, width, height);
      Matter.Composite.add(engine.world, wallsRef.current);
      viewRef.current = { width, height };
      for (const piece of piecesRef.current) {
        const x = clamp(piece.body.position.x, piece.w / 2 + 8, width - piece.w / 2 - 8);
        const y = clamp(piece.body.position.y, piece.h / 2, height - 108 - piece.h / 2);
        Matter.Body.setPosition(piece.body, { x, y });
        Matter.Body.setVelocity(piece.body, { x: 0, y: 0 });
      }
    };
    window.addEventListener("resize", onResize);
    window.visualViewport?.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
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

function makeBounds(Matter: MatterApi, width: number, height: number) {
  const floorY = height - 108;
  const thickness = 80;
  const common = { isStatic: true, friction: 0.55, restitution: 0.2 };
  return [
    Matter.Bodies.rectangle(width / 2, floorY + thickness / 2, width + thickness * 2, thickness, common),
    Matter.Bodies.rectangle(-thickness / 2, height / 2, thickness, height * 2, common),
    Matter.Bodies.rectangle(width + thickness / 2, height / 2, thickness, height * 2, common),
  ];
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}
