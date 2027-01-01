"use client";

import { useEffect, useRef, useState } from "react";

export type ReactionKind = "like" | "nerd";

type Block = {
  id: string;
  kind: ReactionKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  w: number;
  h: number;
  born: number;
  opacity: number;
};

const MAX_BLOCKS = 14;
const LIFE_MS = 9000;

export function ReactionPile({
  drops,
}: {
  drops: Array<{ id: string; kind: ReactionKind; x: number }>;
}) {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const blocksRef = useRef<Block[]>([]);
  const seen = useRef(new Set<string>());
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    const fresh = drops.filter((drop) => !seen.current.has(drop.id));
    if (fresh.length === 0) return;
    fresh.forEach((drop) => seen.current.add(drop.id));
    const now = performance.now();
    const next = [
      ...blocksRef.current,
      ...fresh.map((drop) => ({
        id: drop.id,
        kind: drop.kind,
        x: Math.min(
          window.innerWidth - (drop.kind === "like" ? 92 : 136),
          Math.max(16, drop.x - (drop.kind === "like" ? 42 : 64)),
        ),
        y: reduced.current ? window.innerHeight - 180 : -80,
        vx: reduced.current ? 0 : (Math.random() - 0.5) * 2.2,
        vy: reduced.current ? 0 : 1.5,
        rot: reduced.current ? 0 : (Math.random() - 0.5) * 18,
        vr: reduced.current ? 0 : (Math.random() - 0.5) * 4,
        w: drop.kind === "like" ? 84 : 128,
        h: drop.kind === "like" ? 84 : 64,
        born: now,
        opacity: 1,
      })),
    ].slice(-MAX_BLOCKS);
    blocksRef.current = next;
    setBlocks(next);
  }, [drops]);

  useEffect(() => {
    if (blocks.length === 0) return;
    let frame = 0;
    const tick = (time: number) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const floor = height - 88;
      const current = blocksRef.current
        .filter((block) => time - block.born < LIFE_MS)
        .map((block) => ({ ...block }));

      if (!reduced.current) {
        for (const block of current) {
          block.vy += 0.55;
          block.x += block.vx;
          block.y += block.vy;
          block.rot += block.vr;
          block.vx *= 0.995;
          block.vr *= 0.99;
          const inset = block.kind === "like" ? block.w * 0.08 : 0;
          if (block.x + inset < 8) {
            block.x = 8 - inset;
            block.vx = Math.abs(block.vx) * 0.4;
          }
          if (block.x + block.w - inset > width - 8) {
            block.x = width - 8 - block.w + inset;
            block.vx = -Math.abs(block.vx) * 0.4;
          }
          if (block.y + block.h - inset > floor) {
            block.y = floor - block.h + inset;
            block.vy = block.vy > 1.2 ? -block.vy * 0.28 : 0;
            block.vx *= 0.86;
            block.vr *= 0.7;
          }
        }
        for (let i = 0; i < current.length; i += 1) {
          for (let j = i + 1; j < current.length; j += 1) {
            separate(current[i], current[j]);
          }
        }
      }

      for (const block of current) {
        const age = time - block.born;
        block.opacity = age > LIFE_MS - 1200 ? Math.max(0, (LIFE_MS - age) / 1200) : 1;
      }

      blocksRef.current = current;
      setBlocks(current);
      if (current.length > 0) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [blocks.length]);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden>
      {blocks.map((block) => {
        return (
          <div
            key={block.id}
            className={
              block.kind === "like"
                ? "absolute flex items-center justify-center"
                : "absolute flex items-center justify-center rounded-[18px] border border-[var(--color-border)] bg-white shadow-[0_10px_24px_rgba(23,23,25,0.12)]"
            }
            style={{
              width: block.w,
              height: block.h,
              opacity: block.opacity,
              transform: `translate(${block.x}px, ${block.y}px) rotate(${block.rot}deg)`,
            }}
          >
            {block.kind === "like" ? (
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
        );
      })}
    </div>
  );
}

function separate(a: Block, b: Block) {
  if (a.kind === "like" && b.kind === "like") {
    separateCircles(a, b);
    return;
  }
  if (a.kind === "like" || b.kind === "like") {
    separateCircleBox(a.kind === "like" ? a : b, a.kind === "like" ? b : a);
    return;
  }
  const overlapX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const overlapY = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  if (overlapX <= 0 || overlapY <= 0) return;
  if (overlapX < overlapY) {
    const push = overlapX / 2;
    if (a.x < b.x) {
      a.x -= push;
      b.x += push;
    } else {
      a.x += push;
      b.x -= push;
    }
    a.vx *= -0.2;
    b.vx *= -0.2;
  } else {
    const push = overlapY / 2;
    if (a.y < b.y) {
      a.y -= push;
      b.y += push;
      a.vy = Math.min(a.vy, 0);
    } else {
      b.y -= push;
      a.y += push;
      b.vy = Math.min(b.vy, 0);
    }
  }
}

function circleOf(block: Block) {
  return {
    x: block.x + block.w / 2,
    y: block.y + block.h / 2,
    r: block.w * 0.42,
  };
}

function separateCircles(a: Block, b: Block) {
  const ca = circleOf(a);
  const cb = circleOf(b);
  const dx = cb.x - ca.x;
  const dy = cb.y - ca.y;
  const dist = Math.hypot(dx, dy) || 0.001;
  const overlap = ca.r + cb.r - dist;
  if (overlap <= 0) return;
  const nx = dx / dist;
  const ny = dy / dist;
  a.x -= (nx * overlap) / 2;
  a.y -= (ny * overlap) / 2;
  b.x += (nx * overlap) / 2;
  b.y += (ny * overlap) / 2;
  a.vx *= 0.8;
  b.vx *= 0.8;
  if (ny > 0) a.vy = Math.min(a.vy, 0);
  if (ny < 0) b.vy = Math.min(b.vy, 0);
}

function separateCircleBox(circle: Block, box: Block) {
  const c = circleOf(circle);
  const closestX = Math.min(box.x + box.w, Math.max(box.x, c.x));
  const closestY = Math.min(box.y + box.h, Math.max(box.y, c.y));
  let dx = c.x - closestX;
  let dy = c.y - closestY;
  let dist = Math.hypot(dx, dy);
  if (dist === 0) {
    dx = c.x < box.x + box.w / 2 ? -1 : 1;
    dy = 0;
    dist = 1;
  }
  const overlap = c.r - dist;
  if (overlap <= 0) return;
  const nx = dx / dist;
  const ny = dy / dist;
  circle.x += nx * overlap * 0.6;
  circle.y += ny * overlap * 0.6;
  box.x -= nx * overlap * 0.4;
  box.y -= ny * overlap * 0.4;
  if (ny < 0) circle.vy = Math.min(circle.vy, 0);
  if (ny > 0) box.vy = Math.min(box.vy, 0);
}
