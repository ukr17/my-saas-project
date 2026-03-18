"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition will-change-transform",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/10",
        "disabled:pointer-events-none disabled:opacity-60",
        variant === "primary" &&
          "bg-zinc-900 text-white hover:bg-zinc-800 active:scale-[0.99]",
        variant === "secondary" &&
          "border bg-white text-zinc-900 hover:bg-zinc-50 active:scale-[0.99]",
        variant === "ghost" && "text-zinc-700 hover:bg-zinc-50",
        size === "sm" && "h-9 px-3 text-sm",
        size === "md" && "h-10 px-4 text-sm",
        size === "lg" && "h-11 px-5 text-sm",
        className
      )}
      {...props}
    />
  );
}

