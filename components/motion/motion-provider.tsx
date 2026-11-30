"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

// Animation features load after first paint, so Motion stays out of the critical bundle.
const loadFeatures = () => import("./motion-features").then((module) => module.default);

// reducedMotion="user": with the OS setting on, Motion drops transform animations and keeps opacity fades.
export const MotionProvider = ({ children }: { children: ReactNode }) => (
  <LazyMotion features={loadFeatures} strict>
    <MotionConfig reducedMotion="user" transition={{ duration: 0.4, ease: "easeOut" }}>
      {children}
    </MotionConfig>
  </LazyMotion>
);
