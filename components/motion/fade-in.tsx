"use client";

import type { Variants } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

// --reveal-y is 12px on mobile and 24px from md up (globals.css), so travel scales with the screen.
const reveal: Variants = {
  hidden: { opacity: 0, y: "var(--reveal-y)" },
  visible: { opacity: 1, y: 0 },
};

const VIEWPORT = { once: true, margin: "0px 0px -10% 0px" } as const;

type FadeInProps = { children: ReactNode; className?: string; delay?: number };

export const FadeIn = ({ children, className, delay = 0 }: FadeInProps) => (
  <m.div
    className={className}
    variants={reveal}
    initial="hidden"
    whileInView="visible"
    viewport={VIEWPORT}
    transition={{ duration: 0.45, ease: "easeOut", delay }}
  >
    {children}
  </m.div>
);

type StaggerProps = { children: ReactNode; className?: string; as?: "div" | "ul" | "ol" };

export const Stagger = ({ children, className, as = "div" }: StaggerProps) => {
  const Component = m[as];
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      transition={{ staggerChildren: 0.07 }}
    >
      {children}
    </Component>
  );
};

type StaggerItemProps = { children: ReactNode; className?: string; as?: "div" | "li" };

export const StaggerItem = ({ children, className, as = "div" }: StaggerItemProps) => {
  const Component = m[as];
  return (
    <Component className={className} variants={reveal} transition={{ duration: 0.4, ease: "easeOut" }}>
      {children}
    </Component>
  );
};
