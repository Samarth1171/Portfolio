"use client";

import { motion, useReducedMotion } from "motion/react";

export function RoamingCursors() {
  const reduce = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div
        className="absolute"
        initial={{ x: "72%", y: "28%" }}
        animate={
          reduce
            ? { x: "72%", y: "28%" }
            : {
                x: ["72%", "78%", "70%", "74%", "72%"],
                y: ["28%", "34%", "30%", "24%", "28%"],
              }
        }
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 14, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <CursorMark color="var(--canvas-samarth)" label="Samarth" />
      </motion.div>
      <motion.div
        className="absolute"
        initial={{ x: "58%", y: "78%" }}
        animate={
          reduce
            ? { x: "58%", y: "78%" }
            : {
                x: ["58%", "52%", "61%", "55%", "58%"],
                y: ["78%", "72%", "80%", "76%", "78%"],
              }
        }
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 18, repeat: Infinity, ease: "easeInOut", delay: 0.8 }
        }
      >
        <CursorMark color="var(--canvas-selection)" label="sleep walking" />
      </motion.div>
    </div>
  );
}

function CursorMark({ color, label }: { color: string; label: string }) {
  return (
    <div className="relative">
      <svg width="18" height="22" viewBox="0 0 18 22" fill="none">
        <path
          d="M1 1.5 16.2 12.1c.5.3.3 1.1-.3 1.2l-6.1.8-3.3 5.3c-.3.5-1.1.3-1.2-.3L1 1.5Z"
          fill={color}
        />
      </svg>
      <span
        className="absolute left-3.5 top-5 rounded-[6px] px-2 py-1 text-[12px] font-medium leading-[18px] text-white"
        style={{ background: color }}
      >
        {label}
      </span>
    </div>
  );
}
