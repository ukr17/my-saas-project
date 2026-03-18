"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export function Magnetic({
  children,
  className,
  strength = 18
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const frame = React.useRef<number | null>(null);

  function set(x: number, y: number) {
    const el = ref.current;
    if (!el) return;
    el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
  }

  function reset() {
    set(0, 0);
  }

  function onMove(e: React.PointerEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const x = (dx / rect.width) * strength;
    const y = (dy / rect.height) * strength;

    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => set(x, y));
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={cn("inline-block will-change-transform", className)}
      style={{ transform: "translate3d(0,0,0)" }}
    >
      {children}
    </div>
  );
}

