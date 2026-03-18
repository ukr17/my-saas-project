"use client";

import * as React from "react";
import { motion, useMotionValueEvent, useScroll, LayoutGroup } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/animations/magnetic";
import { cn } from "@/lib/cn";

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = React.useState(false);
  const [active, setActive] = React.useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y: number) => setScrolled(y > 12));

  const link = (id: string, label: string) => (
    <a
      href={id}
      onMouseEnter={() => setActive(id)}
      onMouseLeave={() => setActive(null)}
      className="relative px-2 py-1 text-sm text-zinc-600 hover:text-zinc-900"
    >
      {label}
      {active === id ? (
        <motion.span
          layoutId="nav_underline"
          className="pointer-events-none absolute -bottom-1 left-2 right-2 h-px bg-zinc-900"
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        />
      ) : null}
    </a>
  );

  return (
    <div className="sticky top-0 z-50">
      <div
        className={cn(
          "mx-auto w-full max-w-6xl px-6 pt-4",
          scrolled ? "pb-3" : "pb-4"
        )}
      >
        <motion.header
          animate={{
            backgroundColor: scrolled ? "rgba(255,255,255,0.72)" : "rgba(255,255,255,0)",
            borderColor: scrolled ? "rgba(24,24,27,0.10)" : "rgba(24,24,27,0)",
            boxShadow: scrolled ? "0 10px 30px rgba(24,24,27,0.06)" : "0 0 0 rgba(0,0,0,0)"
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between rounded-2xl border px-4 py-3 backdrop-blur"
        >
          <a href="/" className="group inline-flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 text-white">
              <Zap className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold tracking-tight">ProAgency</span>
          </a>

          <nav className="hidden items-center gap-2 md:flex">
            <LayoutGroup id="nav">
              {link("#features", "Features")}
              {link("#pricing", "Pricing")}
              {link("#faq", "FAQ")}
            </LayoutGroup>
          </nav>

          <div className="flex items-center gap-2">
            <a href="/login" className="hidden md:block">
              <Button variant="secondary" size="md">
                Sign in
              </Button>
            </a>

            <motion.div
              animate={{
                boxShadow: scrolled
                  ? "0 0 0 rgba(0,0,0,0)"
                  : "0 0 0 rgba(0,0,0,0)"
              }}
            >
              <a href="/login">
                <motion.div
                  animate={{
                    boxShadow: [
                      "0 0 0 rgba(99,102,241,0)",
                      "0 0 18px rgba(99,102,241,0.25)",
                      "0 0 0 rgba(99,102,241,0)"
                    ]
                  }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  className="rounded-xl"
                >
                  <Button size="md">
                    Start free <ArrowRight className="h-4 w-4" />
                  </Button>
                </motion.div>
              </a>
            </motion.div>

            <div className="hidden md:block">
              <Magnetic>
                <a href="/login">
                  <Button
                    size="md"
                    className="ml-1 bg-gradient-to-b from-zinc-900 to-zinc-800 hover:shadow-[0_12px_40px_rgba(99,102,241,0.18)] hover:scale-[1.03]"
                  >
                    Create your workspace
                  </Button>
                </a>
              </Magnetic>
            </div>
          </div>
        </motion.header>
      </div>
    </div>
  );
}

