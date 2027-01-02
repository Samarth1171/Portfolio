"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PixelCover } from "@/components/ui/PixelCover";
import type { ScrollCard } from "@/lib/content/types";
import { siteCopy } from "@/lib/copy";

export function ScrollShuffle({ cards }: { cards: ScrollCard[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useLayoutEffect(() => {
    if (reduced || cards.length === 0) return;
    const section = sectionRef.current;
    if (!section) return;
    gsap.registerPlugin(ScrollTrigger);

    const refresh = () => ScrollTrigger.refresh();
    const hero = document.querySelector("[data-comment-section='hero']");
    const heroObserver = hero ? new ResizeObserver(refresh) : null;
    if (hero && heroObserver) heroObserver.observe(hero);
    window.addEventListener("load", refresh);
    void document.fonts?.ready.then(refresh);
    const images = Array.from(section.querySelectorAll("img"));
    images.forEach((image) => image.addEventListener("load", refresh));

    const ctx = gsap.context(() => {
      const cardNodes = gsap.utils.toArray<HTMLElement>("[data-shuffle-card]");
      const textNodes = gsap.utils.toArray<HTMLElement>("[data-shuffle-text]");
      cardNodes.forEach((card, index) => {
        gsap.set(card, {
          xPercent: 0,
          yPercent: index === 0 ? 0 : 120,
          scale: 1,
          rotate: 0,
          opacity: index === 0 ? 1 : 0,
          zIndex: index + 1,
        });
      });
      textNodes.forEach((text, index) => {
        gsap.set(text, { opacity: index === 0 ? 1 : 0, y: index === 0 ? 0 : 28 });
      });

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: () => `top ${document.querySelector("header")?.getBoundingClientRect().height ?? 68}px`,
          end: () => `+=${Math.round(window.innerHeight * Math.max(cards.length, 1))}`,
          pin: true,
          pinSpacing: true,
          pinType: "transform",
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      for (let index = 0; index < cardNodes.length - 1; index += 1) {
        const outgoing = index + 1;
        const odd = outgoing % 2 === 1;
        timeline.to(cardNodes[index + 1], { yPercent: 0, opacity: 1, duration: 1 }, index);
        timeline.to(
          cardNodes[index],
          {
            xPercent: odd ? -15 : 15,
            yPercent: -40,
            scale: 0.85,
            rotate: odd ? -12 : 12,
            duration: 1,
          },
          index,
        );
        timeline.to(textNodes[index], { opacity: 0, y: -28, duration: 0.55 }, index);
        timeline.to(textNodes[index + 1], { opacity: 1, y: 0, duration: 0.55 }, index + 0.4);
        if (index >= 1) {
          timeline.to(
            cardNodes[index - 1],
            { yPercent: -82, opacity: 0, duration: 1 },
            index,
          );
        }
      }
    }, section);

    refresh();
    return () => {
      heroObserver?.disconnect();
      window.removeEventListener("load", refresh);
      images.forEach((image) => image.removeEventListener("load", refresh));
      ctx.revert();
    };
  }, [cards, reduced]);

  if (cards.length === 0) return null;

  if (reduced) {
    return (
      <section
        data-comment-section="scroll"
        className="bg-white px-6 py-16"
        aria-label={siteCopy.scrollReduced}
      >
        <p className="text-center text-[19px] font-semibold text-[var(--color-muted-text)]">
          {siteCopy.scrollIntro}
        </p>
        <div className="mx-auto mt-10 grid max-w-3xl gap-10">
          {cards.map((card) => (
            <article key={card.id} className="grid gap-4">
              <ShufflePhoto card={card} />
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-[40px] font-bold leading-none md:text-[56px]">
                  {card.word}
                </h2>
                <p className="mt-3 text-[16px] leading-6 text-[var(--color-muted-text)]">{card.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      data-comment-section="scroll"
      className="relative z-20 isolate h-[calc(100dvh-var(--navbar-height))] overflow-hidden bg-white"
    >
      <div className="flex h-full flex-col px-5 pb-[calc(var(--toolbar-clearance)+8px)] pt-4 md:px-10">
        <p className="text-center text-[16px] font-semibold text-[var(--color-muted-text)] md:text-[19px]">
          {siteCopy.scrollIntro}
        </p>
        <div className="relative mt-3 min-h-0 flex-1 overflow-hidden">
          {cards.map((card, index) => {
            const side = index % 2 === 0 ? "left" : "right";
            return (
              <div
                key={card.id}
                data-shuffle-text=""
                className={`pointer-events-none absolute z-20 w-[min(100%,280px)] will-change-transform md:top-1/2 md:w-[200px] md:-translate-y-1/2 ${
                  side === "left"
                    ? "bottom-2 left-0 text-left md:bottom-auto md:left-[4%]"
                    : "bottom-2 right-0 text-right md:bottom-auto md:right-[4%]"
                }`}
              >
                <h2 className="font-[family-name:var(--font-display)] text-[40px] font-bold leading-none md:text-[64px]">
                  {card.word}
                </h2>
                <p className="mt-3 text-[15px] leading-6 text-[var(--color-muted-text)] md:text-[16px]">
                  {card.caption}
                </p>
              </div>
            );
          })}
          <div className="absolute left-1/2 top-1/2 z-10 h-[min(100%,calc(100dvh-var(--navbar-height)-var(--toolbar-clearance)-88px))] w-auto max-w-[min(62vw,280px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden aspect-[4/5] md:max-w-[300px]">
            {cards.map((card) => (
              <div
                key={card.id}
                data-shuffle-card=""
                className="absolute inset-x-0 top-0 will-change-transform"
              >
                <ShufflePhoto card={card} />
              </div>
            ))}
            <div className="invisible">
              <ShufflePhoto card={cards[0]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShufflePhoto({ card }: { card: ScrollCard }) {
  return (
    <div className="overflow-hidden rounded-[18px] bg-white shadow-[0_16px_40px_rgba(23,23,25,0.14)]">
      <PixelCover variant="a" className="aspect-[4/5] h-full w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={card.imageSrc}
          alt={card.imageAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </PixelCover>
    </div>
  );
}
