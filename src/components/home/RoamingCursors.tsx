"use client";

import { motion, useReducedMotion } from "motion/react";

export function RoamingCursors() {
  const reduce = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div
        className="absolute"
        initial={{ left: "68%", top: "30%" }}
        animate={
          reduce
            ? { left: "68%", top: "30%" }
            : {
                left: ["68%", "74%", "66%", "71%", "68%"],
                top: ["30%", "36%", "28%", "33%", "30%"],
              }
        }
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 14, repeat: Infinity, ease: "easeInOut" }
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/cursor-samarth.svg" alt="" width={120} height={48} />
      </motion.div>
      <motion.div
        className="absolute"
        initial={{ left: "54%", top: "78%" }}
        animate={
          reduce
            ? { left: "54%", top: "78%" }
            : {
                left: ["54%", "48%", "58%", "51%", "54%"],
                top: ["78%", "72%", "80%", "75%", "78%"],
              }
        }
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 18, repeat: Infinity, ease: "easeInOut", delay: 0.8 }
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/cursor-sleep-walking.svg" alt="" width={124} height={48} />
      </motion.div>
    </div>
  );
}
