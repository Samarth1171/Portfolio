"use client";

import { useEffect, useRef } from "react";

type Press = { x: number; y: number; start: number; radius: number };

type Mask = {
  cssWidth: number;
  cssHeight: number;
  pixelWidth: number;
  pixelHeight: number;
  alpha: Uint8ClampedArray;
};

const GRID = 5;
const INK = "#111111";
const DESKTOP_RADIUS = 76;
const MOBILE_RADIUS = 50;
const DURATION = 820;
const REDUCED_DURATION = 240;

export function NameMarkHalftone({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className: string;
}) {
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pressesRef = useRef<Press[]>([]);
  const startRef = useRef<() => void>(() => {});

  useEffect(() => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    if (!image || !canvas) return;

    let frame = 0;
    let mask: Mask | null = null;
    let maskKey = "";

    const readMask = () => {
      const cssWidth = image.clientWidth;
      const cssHeight = image.clientHeight;
      if (!cssWidth || !cssHeight || !image.naturalWidth) return null;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const key = `${cssWidth}x${cssHeight}x${dpr}x${image.currentSrc}`;
      if (mask && maskKey === key) return mask;

      const pixelWidth = Math.round(cssWidth * dpr);
      const pixelHeight = Math.round(cssHeight * dpr);
      const offscreen = document.createElement("canvas");
      offscreen.width = pixelWidth;
      offscreen.height = pixelHeight;
      const offscreenCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offscreenCtx) return null;
      offscreenCtx.drawImage(image, 0, 0, pixelWidth, pixelHeight);
      const pixels = offscreenCtx.getImageData(0, 0, pixelWidth, pixelHeight).data;
      const alpha = new Uint8ClampedArray(pixelWidth * pixelHeight);
      for (let index = 0, pixel = 0; index < pixels.length; index += 4, pixel += 1) {
        alpha[pixel] = pixels[index + 3];
      }
      mask = { cssWidth, cssHeight, pixelWidth, pixelHeight, alpha };
      maskKey = key;
      return mask;
    };

    const paint = () => {
      const current = readMask();
      const ctx = canvas.getContext("2d");
      if (!current || !ctx) return;

      const dpr = current.pixelWidth / current.cssWidth;
      if (canvas.width !== current.pixelWidth || canvas.height !== current.pixelHeight) {
        canvas.width = current.pixelWidth;
        canvas.height = current.pixelHeight;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, current.cssWidth, current.cssHeight);
      ctx.drawImage(image, 0, 0, current.cssWidth, current.cssHeight);

      const now = performance.now();
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const duration = reduced ? REDUCED_DURATION : DURATION;
      pressesRef.current = pressesRef.current.filter((press) => now - press.start < duration);
      if (pressesRef.current.length === 0) return;

      const minX = Math.max(0, Math.min(...pressesRef.current.map((press) => press.x - press.radius)));
      const maxX = Math.min(current.cssWidth, Math.max(...pressesRef.current.map((press) => press.x + press.radius)));
      const minY = Math.max(0, Math.min(...pressesRef.current.map((press) => press.y - press.radius)));
      const maxY = Math.min(current.cssHeight, Math.max(...pressesRef.current.map((press) => press.y + press.radius)));

      for (let y = Math.floor(minY / GRID) * GRID + GRID / 2; y < maxY; y += GRID) {
        for (let x = Math.floor(minX / GRID) * GRID + GRID / 2; x < maxX; x += GRID) {
          let strength = 0;
          let grade = 0;
          for (const press of pressesRef.current) {
            const dist = Math.hypot(x - press.x, y - press.y);
            if (dist > press.radius) continue;
            const life = 1 - Math.min(1, (now - press.start) / duration);
            const eased = reduced ? life : life * life * (3 - 2 * life);
            const edge = Math.min(1, (press.radius - dist) / 10);
            const next = eased * edge;
            if (next > strength) {
              strength = next;
              grade = 1 - dist / press.radius;
            }
          }
          if (strength < 0.02) continue;

          const px = Math.min(current.pixelWidth - 1, Math.max(0, Math.floor(x * dpr)));
          const py = Math.min(current.pixelHeight - 1, Math.max(0, Math.floor(y * dpr)));
          if (current.alpha[py * current.pixelWidth + px] < 40) continue;

          const cellX = x - GRID / 2;
          const cellY = y - GRID / 2;
          ctx.save();
          ctx.beginPath();
          ctx.rect(cellX, cellY, GRID, GRID);
          ctx.clip();
          ctx.clearRect(cellX, cellY, GRID, GRID);
          if (strength < 0.98) {
            ctx.globalAlpha = 1 - strength;
            ctx.drawImage(image, 0, 0, current.cssWidth, current.cssHeight);
          }
          ctx.globalAlpha = strength;
          ctx.fillStyle = INK;
          ctx.beginPath();
          ctx.arc(x, y, Math.max(0.35, (0.55 + grade * 1.7) * (reduced ? 1 : 0.35 + strength * 0.65)), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      frame = requestAnimationFrame(paint);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    };
    startRef.current = start;

    const rebuild = () => {
      mask = null;
      maskKey = "";
      start();
    };

    if (image.complete) rebuild();
    image.addEventListener("load", rebuild);
    const observer = new ResizeObserver(rebuild);
    observer.observe(image);

    return () => {
      cancelAnimationFrame(frame);
      image.removeEventListener("load", rebuild);
      observer.disconnect();
      startRef.current = () => {};
    };
  }, [src]);

  return (
    <div
      data-name-mark=""
      className={`relative select-none ${className}`}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.stopPropagation();
        window.getSelection()?.removeAllRanges();
        const image = imageRef.current;
        if (!image) return;
        const rect = image.getBoundingClientRect();
        if (rect.width < 1 || rect.height < 1) return;
        const scale = rect.width / image.clientWidth;
        const mobile = window.innerWidth < 768;
        pressesRef.current.push({
          x: ((event.clientX - rect.left) / rect.width) * image.clientWidth,
          y: ((event.clientY - rect.top) / rect.height) * image.clientHeight,
          start: performance.now(),
          radius: (mobile ? MOBILE_RADIUS : DESKTOP_RADIUS) / Math.max(scale, 0.2),
        });
        startRef.current();
      }}
      onDragStart={(event) => event.preventDefault()}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        draggable={false}
        className="name-mark mx-auto block h-auto w-full select-none opacity-0"
      />
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
