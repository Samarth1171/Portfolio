"use client";

import { useEffect, useRef } from "react";

type Press = { x: number; y: number; start: number; radius: number };

type Artwork = {
  cssWidth: number;
  cssHeight: number;
  pixelWidth: number;
  pixelHeight: number;
  alpha: Uint8ClampedArray;
  luminance: Uint8ClampedArray;
  red: Uint8ClampedArray;
  green: Uint8ClampedArray;
  blue: Uint8ClampedArray;
};

const SCREEN = (45 * Math.PI) / 180;
const CELL = 4.2;
const DESKTOP_RADIUS = 78;
const MOBILE_RADIUS = 52;
const DURATION = 860;
const REDUCED_DURATION = 240;

function hash(x: number, y: number) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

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
    let artwork: Artwork | null = null;
    let artworkKey = "";

    const readArtwork = () => {
      const cssWidth = image.clientWidth;
      const cssHeight = image.clientHeight;
      if (!cssWidth || !cssHeight || !image.naturalWidth) return null;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const key = `${cssWidth}x${cssHeight}x${dpr}x${image.currentSrc}`;
      if (artwork && artworkKey === key) return artwork;

      const pixelWidth = Math.round(cssWidth * dpr);
      const pixelHeight = Math.round(cssHeight * dpr);
      const offscreen = document.createElement("canvas");
      offscreen.width = pixelWidth;
      offscreen.height = pixelHeight;
      const offscreenCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offscreenCtx) return null;
      offscreenCtx.drawImage(image, 0, 0, pixelWidth, pixelHeight);
      const pixels = offscreenCtx.getImageData(0, 0, pixelWidth, pixelHeight).data;
      const count = pixelWidth * pixelHeight;
      const alpha = new Uint8ClampedArray(count);
      const luminance = new Uint8ClampedArray(count);
      const red = new Uint8ClampedArray(count);
      const green = new Uint8ClampedArray(count);
      const blue = new Uint8ClampedArray(count);
      for (let index = 0, pixel = 0; index < pixels.length; index += 4, pixel += 1) {
        const r = pixels[index];
        const g = pixels[index + 1];
        const b = pixels[index + 2];
        red[pixel] = r;
        green[pixel] = g;
        blue[pixel] = b;
        alpha[pixel] = pixels[index + 3];
        luminance[pixel] = Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b);
      }
      artwork = { cssWidth, cssHeight, pixelWidth, pixelHeight, alpha, luminance, red, green, blue };
      artworkKey = key;
      return artwork;
    };

    const sample = (art: Artwork, x: number, y: number) => {
      const px = Math.min(art.pixelWidth - 1, Math.max(0, Math.floor(x)));
      const py = Math.min(art.pixelHeight - 1, Math.max(0, Math.floor(y)));
      const index = py * art.pixelWidth + px;
      return {
        alpha: art.alpha[index],
        luminance: art.luminance[index],
        color: `rgb(${art.red[index]} ${art.green[index]} ${art.blue[index]})`,
      };
    };

    const paint = () => {
      const art = readArtwork();
      const ctx = canvas.getContext("2d");
      if (!art || !ctx) return;

      const dpr = art.pixelWidth / art.cssWidth;
      if (canvas.width !== art.pixelWidth || canvas.height !== art.pixelHeight) {
        canvas.width = art.pixelWidth;
        canvas.height = art.pixelHeight;
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, art.pixelWidth, art.pixelHeight);
      ctx.drawImage(image, 0, 0, art.pixelWidth, art.pixelHeight);

      const now = performance.now();
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const duration = reduced ? REDUCED_DURATION : DURATION;
      pressesRef.current = pressesRef.current.filter((press) => now - press.start < duration);
      if (pressesRef.current.length === 0) return;

      const dots = document.createElement("canvas");
      dots.width = art.pixelWidth;
      dots.height = art.pixelHeight;
      const dotsCtx = dots.getContext("2d");
      if (!dotsCtx) return;

      const cos = Math.cos(SCREEN);
      const sin = Math.sin(SCREEN);
      const span = Math.hypot(art.cssWidth, art.cssHeight);
      const steps = Math.ceil(span / CELL) + 2;

      for (const press of pressesRef.current) {
        const life = 1 - Math.min(1, (now - press.start) / duration);
        const eased = reduced ? life : life * life * (3 - 2 * life);
        const ripple = reduced ? 0 : Math.sin((1 - life) * Math.PI) * 10;

        for (let row = -steps; row <= steps; row += 1) {
          for (let col = -steps; col <= steps; col += 1) {
            const gx = col * CELL;
            const gy = row * CELL;
            const x = press.x + gx * cos - gy * sin;
            const y = press.y + gx * sin + gy * cos;
            if (x < -CELL || y < -CELL || x > art.cssWidth + CELL || y > art.cssHeight + CELL) continue;

            const dist = Math.hypot(x - press.x, y - press.y);
            const reach = press.radius + ripple;
            if (dist > reach) continue;

            const pixel = sample(art, x * dpr, y * dpr);
            if (pixel.alpha < 28) continue;

            const n = hash(col + 20, row - 8);
            const organic = reach * (0.78 + n * 0.34);
            const edge = Math.max(0, Math.min(1, (organic - dist) / (16 + n * 10)));
            const strength = eased * edge;
            if (strength < 0.04) continue;

            const darkness = 1 - pixel.luminance / 255;
            const radius =
              (0.45 + darkness * 1.55) *
              (0.82 + n * 0.36) *
              (0.35 + strength * 0.75) *
              dpr;

            dotsCtx.fillStyle = pixel.color;
            dotsCtx.globalAlpha = Math.min(1, 0.35 + strength * 0.75) * (pixel.alpha / 255);
            dotsCtx.beginPath();
            dotsCtx.arc(x * dpr, y * dpr, Math.max(0.35 * dpr, radius), 0, Math.PI * 2);
            dotsCtx.fill();
          }
        }
      }

      dotsCtx.globalAlpha = 1;
      dotsCtx.globalCompositeOperation = "destination-in";
      dotsCtx.drawImage(image, 0, 0, art.pixelWidth, art.pixelHeight);

      const punch = document.createElement("canvas");
      punch.width = art.pixelWidth;
      punch.height = art.pixelHeight;
      const punchCtx = punch.getContext("2d");
      if (!punchCtx) return;
      const mask = punchCtx.createImageData(art.pixelWidth, art.pixelHeight);
      for (let y = 0; y < art.pixelHeight; y += 1) {
        for (let x = 0; x < art.pixelWidth; x += 1) {
          const cssX = x / dpr;
          const cssY = y / dpr;
          let strength = 0;
          for (const press of pressesRef.current) {
            const life = 1 - Math.min(1, (now - press.start) / duration);
            const eased = reduced ? life : life * life * (3 - 2 * life);
            const dist = Math.hypot(cssX - press.x, cssY - press.y);
            const n = hash(cssX * 0.08, cssY * 0.08);
            const reach = press.radius * (0.72 + n * 0.46);
            if (dist > reach) continue;
            const edge = Math.max(0, Math.min(1, (reach - dist) / (18 + n * 16)));
            strength = Math.max(strength, eased * edge);
          }
          const index = y * art.pixelWidth + x;
          const alpha = Math.round(art.alpha[index] * strength);
          mask.data[index * 4 + 3] = alpha;
        }
      }
      punchCtx.putImageData(mask, 0, 0);

      ctx.clearRect(0, 0, art.pixelWidth, art.pixelHeight);
      ctx.drawImage(image, 0, 0, art.pixelWidth, art.pixelHeight);
      ctx.globalCompositeOperation = "destination-out";
      ctx.drawImage(punch, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(dots, 0, 0);

      frame = requestAnimationFrame(paint);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    };
    startRef.current = start;

    const rebuild = () => {
      artwork = null;
      artworkKey = "";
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
