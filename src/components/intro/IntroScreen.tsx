"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { siteCopy } from "@/lib/copy";
import { motionTokens } from "@/lib/motion";

export function IntroScreen({ open, onEnter }: { open: boolean; onEnter: () => void }) {
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 overflow-hidden bg-[var(--color-surface)]"
          initial={false}
          exit={
            reduce ? { opacity: 0 } : { opacity: 0, scale: 1.04, filter: "blur(6px)" }
          }
          transition={{
            duration: reduce ? 0 : motionTokens.durationIntro,
            ease: motionTokens.easeEmphasized,
          }}
        >
          <div className="relative h-full w-full">
            {/* Desktop artwork */}
            <div
              className="pointer-events-none absolute inset-0 hidden md:block"
              aria-hidden
            >
              {/* eslint-disable @next/next/no-img-element */}
              <img
                src="/assets/intro-pixel-cut-silhouette-desktop.svg"
                alt=""
                className="absolute -left-16 top-10 w-[280px] rotate-[13deg] lg:w-[360px]"
              />
              <p className="absolute left-10 top-16 rotate-[-7deg] font-[family-name:var(--font-display)] text-[92px] font-bold leading-none text-[var(--color-ink)] lg:left-16 lg:text-[140px]">
                [ ]
              </p>
              <p className="absolute left-[180px] top-8 rotate-[9deg] font-[family-name:var(--font-display)] text-[88px] font-bold leading-none text-[#ff7858] lg:left-[240px] lg:text-[130px]">
                *
              </p>
              <span className="absolute left-[280px] top-[120px] size-[72px] rounded-full bg-[#d6f56a] lg:left-[360px]" />
              <span className="absolute left-[340px] top-[92px] size-7 rounded-full bg-[#ff9a6b] lg:left-[430px]" />
              <img
                src="/assets/intro-abstract-sunflower-top-desktop.svg"
                alt=""
                className="absolute -right-16 -top-16 w-[280px] lg:w-[380px]"
              />
              <span className="absolute right-[120px] top-16 size-[110px] rounded-full bg-[#f3b6d8]" />
              <span className="absolute right-10 top-[150px] size-14 rounded-full bg-[#3ecf8e]" />
              <img
                src="/assets/intro-freehand-arrow-desktop.svg"
                alt=""
                className="absolute right-16 top-[240px] w-[160px] rotate-[18deg]"
              />
              <img
                src="/assets/intro-pixel-arch-bottom-left-desktop.svg"
                alt=""
                className="absolute -left-16 bottom-8 w-[280px] -rotate-9 lg:w-[380px]"
              />
              <img
                src="/assets/intro-face-collage-accent-desktop.svg"
                alt=""
                className="absolute bottom-10 left-10 w-[140px] rotate-3 lg:w-[180px]"
              />
              <img
                src="/assets/intro-graphic-label-lower-left-desktop.svg"
                alt=""
                className="absolute bottom-16 left-[180px] w-[220px] lg:left-[220px]"
              />
              <span className="absolute bottom-28 right-[220px] size-16 rounded-full bg-[#8bb8ff]" />
              <span className="absolute bottom-16 right-[160px] size-[88px] rounded-full bg-[#ff9a6b]" />
              <span className="absolute -bottom-16 -right-10 size-[240px] rounded-full bg-[#c4a6f5]" />
              <span className="absolute bottom-8 right-16 size-[120px] rounded-full bg-[#3b2a86]" />
              <p className="absolute bottom-28 right-8 rotate-[-11deg] font-[family-name:var(--font-display)] text-[110px] font-bold leading-none text-[#24b578]">
                +
              </p>
              <img
                src="/assets/intro-abstract-sunflower-bottom-desktop.svg"
                alt=""
                className="absolute -bottom-24 right-24 hidden w-[200px] lg:block"
              />
              {/* eslint-enable @next/next/no-img-element */}
            </div>

            {/* Mobile artwork */}
            <div className="pointer-events-none absolute inset-0 md:hidden" aria-hidden>
              {/* eslint-disable @next/next/no-img-element */}
              <img
                src="/assets/intro-pixel-silhouette-mobile.svg"
                alt=""
                className="absolute -left-10 top-6 w-[160px] rotate-9"
              />
              <p className="absolute left-3 top-8 rotate-[-8deg] font-[family-name:var(--font-display)] text-[52px] font-bold leading-none">
                [ ]
              </p>
              <span className="absolute left-[108px] top-12 size-10 rounded-full bg-[#f3b6d8]" />
              <span className="absolute left-[140px] top-7 size-5 rounded-full bg-[#ff9a6b]" />
              <img
                src="/assets/intro-doodle-mobile.svg"
                alt=""
                className="absolute right-8 top-28 w-[90px]"
              />
              <img
                src="/assets/intro-face-illustrated-mobile.svg"
                alt=""
                className="absolute bottom-16 left-4 w-[92px] rotate-3"
              />
              <span className="absolute bottom-24 left-[150px] size-14 rounded-full bg-[#c4a6f5]" />
              <img
                src="/assets/intro-sunflower-edge-mobile.svg"
                alt=""
                className="absolute -bottom-10 -right-8 w-[220px]"
              />
              {/* eslint-enable @next/next/no-img-element */}
            </div>

            <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
              <h1 className="font-[family-name:var(--font-display)] text-[48px] font-bold leading-[1.05] text-[var(--color-ink)] md:text-[80px] lg:text-[104px] lg:leading-[116px]">
                <span className="md:hidden">
                  Samarth
                  <br />
                  Saluja
                </span>
                <span className="hidden md:inline">{siteCopy.name}</span>
              </h1>
              <div className="mt-8">
                <Button onClick={onEnter} className="h-[51px] min-w-[178px] px-6">
                  {siteCopy.introCta}
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
