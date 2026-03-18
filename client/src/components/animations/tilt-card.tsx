"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type TiltCardProps = React.HTMLAttributes<HTMLDivElement> & {
  maxTiltDeg?: number;
  perspective?: number;
  glare?: boolean;
};

export function TiltCard({
  className,
  maxTiltDeg = 10,
  perspective = 900,
  glare = true,
  ...props
}: TiltCardProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const frame = React.useRef<number | null>(null);

  function setTransform(x: number, y: number, opacity: number) {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", `${x.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${y.toFixed(2)}deg`);
    el.style.setProperty("--glare", `${opacity.toFixed(3)}`);
  }

  function reset() {
    setTransform(0, 0, 0);
  }

  function onMove(e: React.PointerEvent) {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1

    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);

    const ry = (px - 0.5) * (maxTiltDeg * 2);
    const rx = (0.5 - py) * (maxTiltDeg * 2);
    const glareOpacity = glare ? Math.min(0.18, Math.max(0, Math.abs(rx) + Math.abs(ry)) / 90) : 0;

    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      setTransform(rx, ry, glareOpacity);
    });
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      onPointerDown={onMove}
      className={cn(
        "relative will-change-transform",
        "[transform-style:preserve-3d]",
        className
      )}
      style={{
        transform: `perspective(${perspective}px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))`
      }}
      {...props}
    >
      {glare ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-[var(--glare,0)] transition-opacity"
          style={{
            background:
              "radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.28), transparent 55%)"
          }}
        />
      ) : null}
      {props.children}
    </div>
  );
}

