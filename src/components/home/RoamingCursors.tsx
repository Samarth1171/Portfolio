"use client";

import { useEffect, useRef } from "react";

type CursorState = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  heading: number;
  speed: number;
  pauseUntil: number;
  rand: () => number;
  cruise: number;
};

const CURSORS = [
  {
    src: "/assets/cursor-samarth.svg",
    width: 120,
    height: 48,
    seed: 17,
    cruise: 118,
    start: { x: 0.72, y: 0.22 },
  },
  {
    src: "/assets/cursor-sleep-walking.svg",
    width: 124,
    height: 48,
    seed: 91,
    cruise: 86,
    start: { x: 0.18, y: 0.68 },
  },
];

export function RoamingCursors() {
  const rootRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const states: CursorState[] = CURSORS.map((cursor) => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      heading: 0,
      speed: 0,
      pauseUntil: 0,
      rand: mulberry32(cursor.seed + Math.floor(Math.random() * 1000)),
      cruise: cursor.cruise,
    }));

    let frame = 0;
    let running = false;
    let visible = true;
    let onscreen = true;
    let last = performance.now();

    const syncHeroBox = () => {
      const hero = document.querySelector<HTMLElement>("[data-comment-section='hero']");
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      root.style.top = `${rect.top}px`;
      root.style.left = `${rect.left}px`;
      root.style.width = `${rect.width}px`;
      root.style.height = `${rect.height}px`;
    };

    const bounds = () => {
      const rect = root.getBoundingClientRect();
      const toolbar = document.querySelector("[data-floating-toolbar]")?.getBoundingClientRect();
      const floor = toolbar ? Math.min(rect.height, toolbar.top - rect.top - 8) : rect.height;
      return { width: rect.width, height: Math.max(80, floor) };
    };

    const clamp = (state: CursorState, index: number) => {
      const size = bounds();
      const cursor = CURSORS[index];
      state.x = Math.min(Math.max(8, state.x), Math.max(8, size.width - cursor.width - 8));
      state.y = Math.min(Math.max(8, state.y), Math.max(8, size.height - cursor.height - 8));
    };

    const paint = (index: number) => {
      const node = nodesRef.current[index];
      const state = states[index];
      if (!node) return;
      node.style.transform = `translate3d(${state.x}px, ${state.y}px, 0)`;
    };

    const place = () => {
      const size = bounds();
      states.forEach((state, index) => {
        const cursor = CURSORS[index];
        state.x = size.width * cursor.start.x;
        state.y = size.height * cursor.start.y;
        state.heading = state.rand() * Math.PI * 2;
        state.vx = 0;
        state.vy = 0;
        state.speed = 0;
        clamp(state, index);
        paint(index);
      });
    };

    const tick = (now: number) => {
      if (!running) return;
      syncHeroBox();
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      const size = bounds();

      states.forEach((state, index) => {
        if (now < state.pauseUntil) {
          state.speed += (0 - state.speed) * Math.min(1, dt * 4);
        } else {
          if (state.speed < 8 && state.rand() < 0.004) {
            state.pauseUntil = now + 180 + state.rand() * 420;
          }
          const wander =
            Math.sin(now / 1400 + index * 2.1) * 0.55 +
            Math.sin(now / 2300 + index * 0.7) * 0.35;
          state.heading += wander * dt;
          const cursor = CURSORS[index];
          const margin = 36;
          if (state.x < margin) state.heading += (0 - state.heading) * 0 + 1.8 * dt;
          if (state.x > size.width - cursor.width - margin) state.heading -= 1.8 * dt;
          if (state.y < margin) state.heading += 1.4 * dt;
          if (state.y > size.height - cursor.height - margin) state.heading -= 1.4 * dt;
          const target = state.cruise * (0.75 + 0.25 * Math.sin(now / 900 + index));
          state.speed += (target - state.speed) * Math.min(1, dt * 2.2);
        }

        const desiredVx = Math.cos(state.heading) * state.speed;
        const desiredVy = Math.sin(state.heading) * state.speed;
        state.vx += (desiredVx - state.vx) * Math.min(1, dt * 3);
        state.vy += (desiredVy - state.vy) * Math.min(1, dt * 3);
        state.x += state.vx * dt;
        state.y += state.vy * dt;
        clamp(state, index);
        paint(index);
      });

      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduced.matches || !visible || !onscreen) return;
      running = true;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const sync = () => {
      if (reduced.matches) {
        stop();
        syncHeroBox();
        place();
        return;
      }
      if (visible && onscreen) start();
      else stop();
    };

    syncHeroBox();
    place();
    const onViewport = () => {
      syncHeroBox();
      states.forEach((state, index) => {
        clamp(state, index);
        paint(index);
      });
    };
    const resize = new ResizeObserver(onViewport);
    const hero = document.querySelector<HTMLElement>("[data-comment-section='hero']");
    if (hero) resize.observe(hero);
    resize.observe(root);
    window.addEventListener("scroll", onViewport, { passive: true });
    window.addEventListener("resize", onViewport);
    const layoutFrame = requestAnimationFrame(() => {
      onViewport();
      place();
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        onscreen = entry?.isIntersecting ?? false;
        sync();
      },
      { threshold: 0.05 },
    );
    observer.observe(root);

    const onVisibility = () => {
      visible = document.visibilityState === "visible";
      sync();
    };
    document.addEventListener("visibilitychange", onVisibility);
    reduced.addEventListener("change", sync);
    sync();

    return () => {
      stop();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(layoutFrame);
      resize.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", onViewport);
      window.removeEventListener("resize", onViewport);
      document.removeEventListener("visibilitychange", onVisibility);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed z-[90] overflow-hidden"
      aria-hidden
    >
      {CURSORS.map((cursor, index) => (
        <div
          key={cursor.src}
          ref={(node) => {
            nodesRef.current[index] = node;
          }}
          className="absolute left-0 top-0 will-change-transform"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cursor.src} alt="" width={cursor.width} height={cursor.height} />
        </div>
      ))}
    </div>
  );
}

function mulberry32(seed: number) {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
