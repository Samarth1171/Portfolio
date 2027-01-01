"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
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
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{
            duration: reduce ? 0 : motionTokens.durationIntro,
            ease: motionTokens.ease,
          }}
        >
          <div className="relative hidden h-full w-full md:block">
            <DesktopIntro onEnter={onEnter} />
          </div>
          <div className="relative h-full w-full md:hidden">
            <MobileIntro onEnter={onEnter} />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function useArtboardScale(width: number, height: number) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const update = () => {
      setScale(Math.max(window.innerWidth / width, window.innerHeight / height));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [width, height]);
  return scale;
}

function DesktopIntro({ onEnter }: { onEnter: () => void }) {
  const scale = useArtboardScale(1728, 1117);
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute left-1/2 top-1/2 origin-center"
        style={{
          width: 1728,
          height: 1117,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
      >
        {/* eslint-disable @next/next/no-img-element */}
        <img
          src="/assets/intro-abstract-sunflower-top-desktop.svg"
          alt=""
          className="absolute left-[1230px] top-[-181px] size-[440px]"
        />
        <img
          src="/assets/intro-abstract-sunflower-bottom-desktop.svg"
          alt=""
          className="absolute left-[1310px] top-[827px] size-[480px]"
        />
        <img
          src="/assets/intro-pixel-cut-silhouette-desktop.svg"
          alt=""
          className="absolute left-[-156px] top-[64px] h-[284px] w-[450px] rotate-[13deg]"
        />
        <img
          src="/assets/intro-pixel-arch-bottom-left-desktop.svg"
          alt=""
          className="absolute left-[-144px] top-[718px] h-[409px] w-[476px] -rotate-9"
        />
        <img
          src="/assets/intro-face-collage-accent-desktop.svg"
          alt=""
          className="absolute bottom-[20px] left-[95px] w-[225px] rotate-3"
        />
        <img
          src="/assets/intro-freehand-arrow-desktop.svg"
          alt=""
          className="absolute left-[1418px] top-[274px] w-[196px] rotate-[18deg]"
        />
        <p className="absolute left-[54px] top-[54px] -rotate-7 font-[family-name:var(--font-display)] text-[180px] font-bold leading-none text-[var(--color-ink)]">
          [ ]
        </p>
        <p className="absolute left-[266px] top-[38px] rotate-9 font-[family-name:var(--font-display)] text-[170px] font-bold leading-none text-[#ff7858]">
          *
        </p>
        <img
          src="/assets/from-context/255b9fc3a68e391d.svg"
          alt=""
          className="absolute left-[387px] top-[151px] size-[87px]"
        />
        <img
          src="/assets/from-context/ae2fa955852a6970.svg"
          alt=""
          className="absolute left-[459px] top-[116px] size-[33px]"
        />
        <img
          src="/assets/from-context/c6839e47414e18a5.svg"
          alt=""
          className="absolute left-[1495px] top-[92px] size-[135px]"
        />
        <img
          src="/assets/from-context/818d951fa9ce6b2a.svg"
          alt=""
          className="absolute left-[1569px] top-[184px] size-[73px]"
        />
        <img
          src="/assets/intro-graphic-label-lower-left-desktop.svg"
          alt=""
          className="absolute left-[247px] top-[1010px] w-[288px]"
        />
        <img
          src="/assets/from-context/fdd8e8f3e05b739f.svg"
          alt=""
          className="absolute left-[1190px] top-[915px] size-[117px]"
        />
        <img
          src="/assets/from-context/69f42c37542a4d8b.svg"
          alt=""
          className="absolute left-[1150px] top-[866px] size-[61px]"
        />
        <p className="absolute left-[1490px] top-[697px] -rotate-11 font-[family-name:var(--font-display)] text-[150px] font-bold leading-none text-[#24b578]">
          +
        </p>
        {/* eslint-enable @next/next/no-img-element */}

        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center">
          <h1 className="font-[family-name:var(--font-display)] text-[104px] font-bold leading-[116px] text-[var(--color-ink)]">
            {siteCopy.name}
          </h1>
          <div className="mt-[34px]">
            <Button onClick={onEnter} className="h-[51px] w-[194px]">
              {siteCopy.introCta}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileIntro({ onEnter }: { onEnter: () => void }) {
  const scale = useArtboardScale(390, 844);
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute left-1/2 top-1/2 origin-center"
        style={{
          width: 390,
          height: 844,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
      >
        {/* eslint-disable @next/next/no-img-element */}
        <img
          src="/assets/intro-pixel-silhouette-mobile.svg"
          alt=""
          className="absolute left-[-65px] top-[34px] h-[110px] w-[175px] rotate-9"
        />
        <p className="absolute left-[8px] top-[21px] -rotate-8 font-[family-name:var(--font-display)] text-[62px] font-bold leading-none">
          [ ]
        </p>
        <img
          src="/assets/from-context/0ebc1c89e1423b77.svg"
          alt=""
          className="absolute left-[113px] top-[53px] size-[41px]"
        />
        <img
          src="/assets/from-context/b3e3e41c6641a829.svg"
          alt=""
          className="absolute left-[145px] top-[32px] size-[21px]"
        />
        <img
          src="/assets/intro-doodle-mobile.svg"
          alt=""
          className="absolute left-[267px] top-[153px] w-[95px]"
        />
        <img
          src="/assets/intro-face-illustrated-mobile.svg"
          alt=""
          className="absolute bottom-[67px] left-[15px] w-[94px] rotate-3"
        />
        <img
          src="/assets/from-context/51515193230f7838.svg"
          alt=""
          className="absolute left-[180px] top-[699px] size-[67px]"
        />
        <img
          src="/assets/intro-sunflower-edge-mobile.svg"
          alt=""
          className="absolute left-[221px] top-[650px] size-[273px]"
        />
        {/* eslint-enable @next/next/no-img-element */}

        <div className="absolute inset-x-0 top-[316px] z-10 text-center">
          <h1 className="font-[family-name:var(--font-display)] text-[54px] font-bold leading-[65px] text-[var(--color-ink)]">
            Samarth
            <br />
            Saluja
          </h1>
          <div className="mt-[31px] flex justify-center">
            <Button onClick={onEnter} className="h-[46px] w-[178px]">
              {siteCopy.introCta}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
