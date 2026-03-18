export const easeOutCubic = [0.16, 1, 0.3, 1] as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: easeOutCubic }
  }
} as const;

export const stagger = (staggerChildren = 0.08, delayChildren = 0) =>
  ({
    hidden: {},
    show: {
      transition: {
        delayChildren,
        staggerChildren
      }
    }
  }) as const;

