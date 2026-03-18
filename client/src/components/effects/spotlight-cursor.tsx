"use client";

import * as React from "react";

export function SpotlightCursor() {
  React.useEffect(() => {
    const root = document.documentElement;
    let frame: number | null = null;

    function onMove(e: PointerEvent) {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--sx", `${e.clientX}px`);
        root.style.setProperty("--sy", `${e.clientY}px`);
      });
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="spotlight" aria-hidden />;
}

