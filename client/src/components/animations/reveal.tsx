"use client";

import * as React from "react";
import { MotionDiv } from "@/components/motion";
import { cn } from "@/lib/cn";
import type { Variants } from "framer-motion";
import { fadeUp } from "./variants";

export function Reveal({
  children,
  className,
  variants,
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
}) {
  return (
    <MotionDiv
      className={cn(className)}
      variants={variants ?? fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -120px 0px" }}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </MotionDiv>
  );
}

