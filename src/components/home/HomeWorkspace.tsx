"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type TouchEvent,
} from "react";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/Icon";
import { IntroScreen } from "@/components/intro/IntroScreen";
import type { CanvasPhoto, Post, SocialLink } from "@/lib/content";
import { siteCopy } from "@/lib/copy";
import {
  dismissIntro,
  getIntroServerSnapshot,
  isIntroDismissed,
  subscribeIntro,
} from "@/lib/intro";
import { BlogPanel } from "./BlogPanel";
import type { HomeTool } from "./FloatingToolbar";
import { Inspector } from "./Inspector";
import { NameMarkHalftone } from "./NameMarkHalftone";
import { RoamingCursors } from "./RoamingCursors";

const ZOOM_STEPS = [50, 75, 100, 125];
const WORLD = { width: 2200, height: 1680 };

export function HomeWorkspace({
  posts,
  photos,
  socials,
  tool: _tool,
  onTool,
  zoom,
  onZoom,
  children,
}: {
  posts: Post[];
  photos: CanvasPhoto[];
  socials: SocialLink[];
  tool: HomeTool;
  onTool: (tool: HomeTool) => void;
  zoom: number;
  onZoom: (zoom: number) => void;
  children?: ReactNode;
}) {
  const introDismissed = useSyncExternalStore(
    subscribeIntro,
    isIntroDismissed,
    getIntroServerSnapshot,
  );
  const pan = { x: 0, y: 0 };
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [inspectorTab, setInspectorTab] = useState("details");
  const [mobileSheet, setMobileSheet] = useState<"blogs" | "details" | null>(null);
  const [fit, setFit] = useState({ hero: 1, world: 0.55, width: 0, height: 0 });
  const [heroShiftY, setHeroShiftY] = useState(0);
  const pinch = useRef<{ distance: number; zoom: number } | null>(null);
  const gestureZoom = useRef(100);
  const [phoneLayout, setPhoneLayout] = useState(false);
  const canvasRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = canvasRef.current;
    if (!node) return;
    const update = () => {
      const { width, height } = node.getBoundingClientRect();
      setFit({
        hero: Math.min((width - 28) / 820, (height - (width < 768 ? 340 : 280)) / (width < 768 ? 780 : width < 1100 ? 760 : 640), 1),
        world: Math.min((width - 16) / WORLD.width, (height - 120) / WORLD.height),
        width,
        height,
      });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    const onViewport = () => setPhoneLayout(window.innerWidth < 768);
    onViewport();
    window.addEventListener("resize", onViewport);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onViewport);
    };
  }, []);

  const selected = useMemo(
    () => photos.find((photo) => photo.id === selectedId) ?? null,
    [photos, selectedId],
  );

  const zoomedOut = zoom <= 75;
  const scale = zoom >= 100 ? fit.hero * (zoom / 100) : Math.min(0.92, fit.world * (zoom / 50) * 1.28);
  useLayoutEffect(() => {
    if (zoomedOut || phoneLayout || fit.height === 0) return;
    const canvas = canvasRef.current;
    const ctas = canvas?.querySelector<HTMLElement>("[data-hero-ctas]");
    const hint = canvas?.querySelector<HTMLElement>("[data-zoom-hint]");
    const greeting = canvas?.querySelector<HTMLElement>("[data-hero-greeting]");
    const toolbar = document.querySelector<HTMLElement>("[data-floating-toolbar]");
    if (!canvas || !ctas || !hint || !toolbar) return;
    const ctaBottom = Math.max(...[...ctas.querySelectorAll("a")].map((node) => node.getBoundingClientRect().bottom));
    const limit = Math.min(hint.getBoundingClientRect().top, toolbar.getBoundingClientRect().top) - 18;
    const delta = ctaBottom - limit;
    if (delta <= 1) return;
    const canvasTop = canvas.getBoundingClientRect().top;
    const greetingTop = greeting?.getBoundingClientRect().top ?? canvasTop + 80;
    const minGreeting = canvasTop + (phoneLayout ? 40 : 52);
    const room = Math.max(0, greetingTop - minGreeting);
    const next = heroShiftY - Math.min(delta, room);
    if (Math.abs(next - heroShiftY) > 1) setHeroShiftY(next);
  }, [fit.height, fit.width, scale, zoomedOut, phoneLayout, heroShiftY, introDismissed]);

  const changeZoom = useCallback((next: number) => {
    const clamped = Math.min(125, Math.max(50, next));
    onZoom(clamped);
    if (clamped >= 100) setSelectedId(null);
  }, [onZoom]);

  useEffect(() => {
    const node = canvasRef.current;
    if (!node) return;

    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey) return;
      event.preventDefault();
      const next = zoom + (event.deltaY > 0 ? -4 : 4);
      changeZoom(next);
    };

    const onGestureStart = (event: Event) => {
      event.preventDefault();
      gestureZoom.current = zoom;
    };

    const onGesture = (event: Event) => {
      event.preventDefault();
      const gesture = event as Event & { scale?: number };
      if (typeof gesture.scale === "number") {
        changeZoom(Math.round(gestureZoom.current * gesture.scale));
      }
    };

    node.addEventListener("wheel", onWheel, { passive: false });
    node.addEventListener("gesturestart", onGestureStart);
    node.addEventListener("gesturechange", onGesture);
    return () => {
      node.removeEventListener("wheel", onWheel);
      node.removeEventListener("gesturestart", onGestureStart);
      node.removeEventListener("gesturechange", onGesture);
    };
  }, [changeZoom, zoom]);

  const enter = useCallback(() => {
    dismissIntro();
  }, []);

  const stepZoom = (direction: -1 | 1) => {
    const index = ZOOM_STEPS.findIndex((step) => step === zoom);
    const nextIndex = Math.min(
      ZOOM_STEPS.length - 1,
      Math.max(0, (index === -1 ? 2 : index) + direction),
    );
    changeZoom(ZOOM_STEPS[nextIndex]);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedId(null);
        setMobileSheet(null);
        onTool("select");
      }
      if (event.key === "+" || event.key === "=") stepZoom(1);
      if (event.key === "-" || event.key === "_") stepZoom(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 2) return;
    const [a, b] = [event.touches[0], event.touches[1]];
    pinch.current = {
      distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
      zoom,
    };
  };

  const onTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 2 || !pinch.current) return;
    event.preventDefault();
    const [a, b] = [event.touches[0], event.touches[1]];
    const distance = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    changeZoom(Math.round(pinch.current.zoom * (distance / pinch.current.distance)));
  };

  const onTouchEnd = () => {
    pinch.current = null;
  };

  return (
    <>
      <IntroScreen open={!introDismissed} onEnter={enter} />

      <div className="flex flex-col">
        <div className="grid h-[calc(100dvh-var(--navbar-height)-49px)] grid-cols-1 md:h-[calc(100dvh-var(--navbar-height))] md:grid-cols-[246px_minmax(0,1fr)_296px]">
          <div className="hidden h-full overflow-y-auto border-r border-[var(--color-border)] md:block">
            <BlogPanel posts={posts} socials={socials} />
          </div>

          <div className="min-w-0">
          <section
            ref={canvasRef}
            data-comment-section="hero"
            className="relative h-[calc(100dvh-var(--navbar-height)-49px)] overflow-hidden canvas-dots md:h-[calc(100dvh-var(--navbar-height))]"
            onClick={(event) => {
              if (event.target === event.currentTarget) setSelectedId(null);
            }}
          >
            <p className="absolute left-4 top-4 z-10 text-[12px] leading-[18px] text-[var(--color-muted-text)] md:left-7 md:top-6">
              <span className="md:hidden">
                {zoomedOut ? siteCopy.photoBoardNameMobile : siteCopy.canvasName}
              </span>
              <span className="hidden md:inline">
                {zoomedOut ? siteCopy.photoBoardName : siteCopy.canvasName}
              </span>
            </p>
            {zoomedOut ? (
              <p className="absolute right-4 top-4 z-10 text-[12px] text-[var(--color-muted-text)] md:hidden">
                {zoom}%
              </p>
            ) : null}

            <div
              className={`absolute left-3 right-3 top-12 z-10 flex justify-between md:hidden ${zoomedOut ? "hidden" : ""}`}
            >
              <Button
                variant="secondary"
                size="sm"
                onClick={(event) => {
                  event.stopPropagation();
                  setMobileSheet("blogs");
                }}
              >
                Blogs
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={(event) => {
                  event.stopPropagation();
                  setMobileSheet("details");
                }}
              >
                Details
              </Button>
            </div>

            <div
              className="absolute inset-0 z-[1] touch-pan-y"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <div
                className="absolute left-1/2 top-1/2 origin-center"
                style={{
                  width: WORLD.width,
                  height: WORLD.height,
                  transform: `translate(calc(-50% + ${pan.x}px), calc(-50% + ${pan.y + (zoomedOut ? 0 : heroShiftY)}px)) scale(${scale})`,
                }}
              >
                {photos.map((photo) => (
                  <PhotoTile
                    key={photo.id}
                    photo={photo}
                    visible={zoomedOut}
                    boost={1.55}
                    selected={photo.id === selectedId}
                    onSelect={() => {
                      setSelectedId(photo.id);
                      setInspectorTab("details");
                    }}
                  />
                ))}

                {phoneLayout ? null : (
                  <HeroMark
                    selected={!zoomedOut && !selectedId}
                    scale={scale}
                    compact={false}
                    lift={50 / Math.max(scale, 0.2)}
                  />
                )}
              </div>
            </div>

            {phoneLayout && !zoomedOut ? (
              <div className="pointer-events-none absolute inset-x-0 top-[104px] bottom-[calc(var(--toolbar-clearance)+34px)] z-[2] flex items-center justify-center px-4">
                <div className="pointer-events-auto w-full max-w-[360px]">
                  <HeroMark selected={!selectedId} scale={1} compact stacked />
                </div>
              </div>
            ) : null}

            {zoomedOut ? (
              <p data-zoom-hint="" className="pointer-events-none absolute bottom-[calc(var(--toolbar-clearance)+8px)] left-1/2 z-10 w-[min(100%-32px,420px)] -translate-x-1/2 text-center text-[12px] leading-[18px] text-[var(--color-muted-text)]">
                <span className="md:hidden">{siteCopy.photoBoardHintMobile}</span>
                <span className="hidden md:inline">{siteCopy.photoBoardHint}</span>
              </p>
            ) : (
              <p data-zoom-hint="" className="pointer-events-none absolute bottom-[calc(var(--toolbar-clearance)+10px)] left-1/2 z-10 w-[min(100%-32px,420px)] -translate-x-1/2 text-center text-[12px] leading-[18px] text-[var(--color-muted-text)]">
                <span className="md:hidden">{siteCopy.zoomHintMobile}</span>
                <span className="hidden md:inline">{siteCopy.zoomHint}</span>
              </p>
            )}

          </section>
          {!zoomedOut ? <RoamingCursors /> : null}
          </div>

          <div className="hidden h-full overflow-y-auto border-l border-[var(--color-border)] md:block">
            <Inspector tab={inspectorTab} onTab={setInspectorTab} photo={selected} />
          </div>
        </div>
        {children}
      </div>

      {mobileSheet ? (
        <div className="fixed inset-x-0 bottom-0 top-[var(--navbar-height)] z-50 bg-[var(--color-surface)] md:hidden">
          <div className="flex items-center justify-between px-5 py-4">
            <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold">
              {mobileSheet === "blogs" ? siteCopy.blogs : siteCopy.details}
            </h2>
            <Button variant="secondary" size="sm" onClick={() => setMobileSheet(null)}>
              Close
            </Button>
          </div>
          {mobileSheet === "blogs" ? (
            <BlogPanel posts={posts} socials={socials} hideTitle />
          ) : (
            <Inspector tab={inspectorTab} onTab={setInspectorTab} photo={selected} />
          )}
        </div>
      ) : null}

      {selected && zoomedOut ? (
        <div className="fixed inset-x-3 bottom-24 z-20 rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-lg md:hidden">
          <p className="text-[18px] font-semibold">{selected.title}</p>
          <p className="mt-1 text-[14px] text-[var(--color-muted-text)]">
            {selected.caption}
          </p>
        </div>
      ) : null}
    </>
  );
}

function HeroMark({
  selected,
  scale,
  compact,
  stacked = false,
  lift = 0,
}: {
  selected: boolean;
  scale: number;
  compact: boolean;
  stacked?: boolean;
  lift?: number;
}) {
  const boost = stacked ? 1 : 1 / Math.max(scale, 0.2);
  const greetingSize = stacked ? undefined : (compact ? 22 : 28) * boost;
  const taglineSize = stacked ? undefined : (compact ? 24 : 28) * boost;

  return (
    <div
      className={stacked ? "relative mx-auto w-full" : "absolute left-1/2 w-[760px] -translate-x-1/2"}
      style={stacked ? undefined : { top: 518 - lift }}
      onClick={(event) => event.stopPropagation()}
    >
      <p
        data-hero-greeting
        className="text-center font-semibold text-[var(--color-muted-text)]"
        style={{
          fontSize: greetingSize ?? "clamp(18px, 5.2vw, 22px)",
          lineHeight: 1.2,
          marginBottom: stacked ? 28 : (compact ? 36 : 46) * boost,
        }}
      >
        {siteCopy.greeting}
      </p>
      <div className={stacked ? "relative mx-auto w-[clamp(210px,72vw,328px)]" : "relative"}>
        {selected ? (
          <>
            <div className="pointer-events-none absolute -inset-3 border-[1.5px] border-[var(--canvas-selection)]">
              <Handle className="-left-[5px] -top-[5px]" />
              <Handle className="-right-[5px] -top-[5px]" />
              <Handle className="-bottom-[5px] -left-[5px]" />
              <Handle className="-bottom-[5px] -right-[5px]" />
              <span className="absolute -top-6 left-0 font-[family-name:var(--font-mono)] text-[11px] text-[var(--canvas-selection)]">
                {siteCopy.nameMark}
              </span>
            </div>
          </>
        ) : null}
        <NameMarkHalftone
          src="/assets/wordmark-samarth-saluja-lettering.svg"
          alt={siteCopy.name}
          className="mx-auto hidden w-full md:block"
        />
        <NameMarkHalftone
          src="/assets/wordmark-samarth-saluja-mobile.svg"
          alt=""
          className="mx-auto w-full md:hidden"
        />
      </div>
      {selected ? (
        <div className="mx-auto mt-2 w-fit rounded-[4px] bg-[var(--canvas-selection)] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-white">
          760 × 414
        </div>
      ) : null}
      <p
        className="text-center font-[family-name:var(--font-display)] font-bold text-[var(--color-ink)]"
        style={{
          marginTop: stacked ? 16 : 24 * boost,
          fontSize: taglineSize ?? "clamp(20px, 6vw, 24px)",
          lineHeight: 1.2,
        }}
      >
        <span className="md:hidden">
          Learning through
          <br />
          experimenting
        </span>
        <span className="hidden md:inline">{siteCopy.tagline}</span>
      </p>
      <div
        data-hero-ctas=""
        className="mt-6 flex flex-wrap items-center justify-center gap-3"
        style={
          stacked
            ? undefined
            : {
                transform: `scale(${1 / Math.max(scale, 0.2)})`,
                transformOrigin: "center top",
                minHeight: 48 / Math.max(scale, 0.2),
              }
        }
      >
        <Button href="/works" size="lg" className={stacked ? "min-w-0 px-4" : "min-w-[168px]"}>
          {siteCopy.viewWork}
          <ArrowUpRight />
        </Button>
        <Button href="/contact" variant="secondary" size="lg" className={stacked ? "min-w-0 px-4" : "min-w-[148px]"}>
          {siteCopy.sayHi}
          <ArrowUpRight />
        </Button>
      </div>
      <div className="absolute -right-2 top-[58%] hidden w-[156px] rotate-6 bg-[var(--color-accent-soft)] px-4 py-3.5 shadow-[0_6px_16px_rgba(0,0,0,0.12)] lg:block">
        <p className="text-[11px] leading-4 opacity-55">{siteCopy.noteLabel}</p>
        <p className="mt-1.5 text-[18px] font-semibold leading-6">
          {siteCopy.noteBody.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

function PhotoTile({
  photo,
  visible,
  selected,
  boost = 1,
  onSelect,
}: {
  photo: CanvasPhoto;
  visible: boolean;
  selected: boolean;
  boost?: number;
  onSelect: () => void;
}) {
  const width = photo.width * boost;
  const height = photo.height * boost;
  return (
    <button
      type="button"
      className="absolute text-left ui-transition"
      style={{
        left: photo.x - (width - photo.width) / 2,
        top: photo.y - (height - photo.height) / 2,
        width,
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
      }}
      onClick={(event) => {
        event.stopPropagation();
        onSelect();
      }}
    >
      <div className="relative rounded-[3px] border border-[var(--color-border)] bg-[var(--color-surface)] p-[7px]">
        {selected ? (
          <div className="pointer-events-none absolute -inset-[3px] border-2 border-[var(--canvas-selection)]">
            <Handle className="-left-[5px] -top-[5px]" />
            <Handle className="-right-[5px] -top-[5px]" />
            <Handle className="-bottom-[5px] -left-[5px]" />
            <Handle className="-bottom-[5px] -right-[5px]" />
            <span className="absolute -top-[26px] left-0 rounded-[3px] bg-[var(--canvas-selection)] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-white">
              Photo {String(photo.index).padStart(2, "0")}
            </span>
          </div>
        ) : null}
        <div
          className="flex items-center justify-center rounded-[2px] bg-[var(--color-paper)] text-[var(--color-muted-text)]"
          style={{ height }}
        >
          {photo.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photo.src}
              alt={photo.alt}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-[13px]">{photo.title}</span>
          )}
        </div>
      </div>
      <p className="mt-2 text-[14px] font-medium">{photo.title}</p>
      <p className="text-[12px] text-[var(--color-muted-text)]">{photo.caption}</p>
    </button>
  );
}

function Handle({ className }: { className: string }) {
  return (
    <span
      className={`absolute size-2 border-[1.5px] border-[var(--canvas-selection)] bg-white ${className}`}
    />
  );
}
