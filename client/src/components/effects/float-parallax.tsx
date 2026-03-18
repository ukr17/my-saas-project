"use client";

import * as React from "react";
import { MotionDiv } from "@/components/motion";
import { useScroll, useTransform } from "framer-motion";

export function FloatParallax({
  children
}: {
  children: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <MotionDiv
      ref={ref}
      style={{ y }}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </MotionDiv>
  );
}

