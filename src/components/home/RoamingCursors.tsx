"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };

type CursorState = {
  x: number;
  y: number;
  from: Point;
  control: Point;
  to: Point;
  started: number;
  duration: number;
  pauseUntil: number;
  pressUntil: number;
  hover: boolean;
  rand: () => number;
  speed: number;
  pause: [number, number];
};

const CURSORS = [
  {
    src: "/assets/cursor-samarth.svg",
    width: 120,
    height: 48,
    seed: 17,
    speed: 0.22,
    pause: [280, 900] as [number, number],
    start: { x: 0.72, y: 0.22 },
  },
  {
    src: "/assets/cursor-sleep-walking.svg",
    width: 124,
    height: 48,
    seed: 91,
    speed: 0.14,
    pause: [500, 1400] as [number, number],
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
      from: { x: 0, y: 0 },
      control: { x: 0, y: 0 },
      to: { x: 0, y: 0 },
      started: 0,
      duration: 1,
      pauseUntil: 0,
      pressUntil: 0,
      hover: false,
      rand: mulberry32(cursor.seed + Math.floor(Math.random() * 1000)),
      speed: cursor.speed,
      pause: cursor.pause,
    }));

    let frame = 0;
    let running = false;
    let visible = true;
    let onscreen = true;
    let pausedAt = 0;

    const bounds = () => {
      const rect = root.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    };

    const clampPoint = (point: Point, index: number, size: { width: number; height: number }) => {
      const cursor = CURSORS[index];
      const maxX = Math.max(8, size.width - cursor.width - 8);
      const maxY = Math.max(8, size.height - cursor.height - 8);
      return {
        x: Math.min(maxX, Math.max(8, point.x)),
        y: Math.min(maxY, Math.max(8, point.y)),
      };
    };

    const paint = (index: number, now: number) => {
      const node = nodesRef.current[index];
      const state = states[index];
      if (!node) return;
      const pressed = now < state.pressUntil;
      node.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) scale(${pressed ? 0.92 : 1})`;
    };

    const place = () => {
      const size = bounds();
      states.forEach((state, index) => {
        const cursor = CURSORS[index];
        const next = avoidGreeting(
          { x: size.width * cursor.start.x, y: size.height * cursor.start.y },
          index,
          size,
        );
        state.x = next.x;
        state.y = next.y;
        state.from = next;
        state.to = next;
        state.control = next;
        state.pauseUntil = performance.now() + 200 + index * 180;
        paint(index, performance.now());
      });
    };

    const targets = () => {
      const canvas = root.parentElement;
      if (!canvas) return [];
      const canvasRect = canvas.getBoundingClientRect();
      return Array.from(canvas.querySelectorAll<HTMLElement>("a, button, img"))
        .map((node) => node.getBoundingClientRect())
        .filter(
          (rect) =>
            rect.width > 24 &&
            rect.height > 16 &&
            rect.bottom > canvasRect.top &&
            rect.top < canvasRect.bottom &&
            rect.right > canvasRect.left &&
            rect.left < canvasRect.right,
        )
        .map((rect) => ({
          x: rect.left - canvasRect.left + rect.width * 0.45,
          y: rect.top - canvasRect.top + rect.height * 0.4,
        }));
    };

    const greetingZone = () => {
      const canvas = root.parentElement;
      const greeting = canvas?.querySelector<HTMLElement>("[data-hero-greeting]");
      if (!canvas || !greeting) return null;
      const canvasRect = canvas.getBoundingClientRect();
      const rect = greeting.getBoundingClientRect();
      return {
        left: rect.left - canvasRect.left - 18,
        right: rect.right - canvasRect.left + 18,
        top: rect.top - canvasRect.top - 16,
        bottom: rect.bottom - canvasRect.top + 16,
      };
    };

    const avoidGreeting = (point: Point, index: number, size: { width: number; height: number }) => {
      const zone = greetingZone();
      const cursor = CURSORS[index];
      if (!zone) return clampPoint(point, index, size);
      const overlaps =
        point.x < zone.right &&
        point.x + cursor.width > zone.left &&
        point.y < zone.bottom &&
        point.y + cursor.height > zone.top;
      if (!overlaps) return clampPoint(point, index, size);
      const above = zone.top - cursor.height - 8;
      const below = zone.bottom + 8;
      const nextY = above > 8 ? above : below;
      return clampPoint({ x: point.x, y: nextY }, index, size);
    };

    const chooseTarget = (state: CursorState, index: number) => {
      const size = bounds();
      const items = targets();
      const hover = items.length > 0 && state.rand() < 0.38;
      const raw = hover
        ? items[Math.floor(state.rand() * items.length)]
        : {
            x: 12 + state.rand() * Math.max(24, size.width - CURSORS[index].width - 24),
            y: 12 + state.rand() * Math.max(24, size.height - CURSORS[index].height - 24),
          };
      const to = avoidGreeting(raw, index, size);
      const dx = to.x - state.x;
      const dy = to.y - state.y;
      const distance = Math.hypot(dx, dy);
      const bend = (state.rand() - 0.5) * Math.min(180, 40 + distance * 0.45);
      const mid = {
        x: (state.x + to.x) / 2 - dy * 0.15 + bend,
        y: (state.y + to.y) / 2 + dx * 0.15 - bend * 0.4,
      };
      state.from = { x: state.x, y: state.y };
      state.to = to;
      state.control = clampPoint(mid, index, size);
      state.hover = hover;
      state.duration = Math.max(700, distance / (state.speed * (0.75 + state.rand() * 0.7)));
      state.started = performance.now();
    };

    const tick = (now: number) => {
      if (!running) return;
      const size = bounds();

      states.forEach((state, index) => {
        const clamped = clampPoint({ x: state.x, y: state.y }, index, size);
        state.x = clamped.x;
        state.y = clamped.y;

        if (now < state.pauseUntil) {
          paint(index, now);
          return;
        }

        if (state.started < state.pauseUntil) state.started = now;

        if (state.duration <= 1 || now >= state.started + state.duration) {
          state.x = state.to.x;
          state.y = state.to.y;
          const [minPause, maxPause] = state.pause;
          const pause = minPause + state.rand() * (maxPause - minPause);
          state.pauseUntil = now + (state.hover ? pause + 220 : pause);
          if (state.hover && state.rand() < 0.55) state.pressUntil = now + 160;
          chooseTarget(state, index);
          paint(index, now);
          return;
        }

        const t = easeInOut((now - state.started) / state.duration);
        const point = quad(state.from, state.control, state.to, t);
        const next = avoidGreeting(point, index, size);
        state.x = next.x;
        state.y = next.y;
        paint(index, now);
      });

      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduced.matches || !visible || !onscreen) return;
      const now = performance.now();
      if (pausedAt) {
        const gap = now - pausedAt;
        states.forEach((state) => {
          state.started += gap;
          state.pauseUntil += gap;
          state.pressUntil += gap;
        });
        pausedAt = 0;
      }
      running = true;
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (running) pausedAt = performance.now();
      running = false;
      cancelAnimationFrame(frame);
    };

    const sync = () => {
      if (reduced.matches) {
        stop();
        place();
        return;
      }
      if (visible && onscreen) start();
      else stop();
    };

    place();
    states.forEach((state, index) => chooseTarget(state, index));

    const resize = new ResizeObserver(() => {
      const size = bounds();
      states.forEach((state, index) => {
        const next = clampPoint({ x: state.x, y: state.y }, index, size);
        state.x = next.x;
        state.y = next.y;
        state.to = clampPoint(state.to, index, size);
        state.control = clampPoint(state.control, index, size);
        paint(index, performance.now());
      });
    });
    resize.observe(root);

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
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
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

function quad(from: Point, control: Point, to: Point, t: number) {
  const u = 1 - t;
  return {
    x: u * u * from.x + 2 * u * t * control.x + t * t * to.x,
    y: u * u * from.y + 2 * u * t * control.y + t * t * to.y,
  };
}

function easeInOut(t: number) {
  const clamped = Math.min(1, Math.max(0, t));
  return clamped < 0.5
    ? 2 * clamped * clamped
    : 1 - Math.pow(-2 * clamped + 2, 2) / 2;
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
