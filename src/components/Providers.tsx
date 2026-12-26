"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { SectionTransition } from "./SectionTransition";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SectionTransition />
      {children}
    </MotionConfig>
  );
}
