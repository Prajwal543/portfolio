"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { MouseEvent, ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  "aria-label"?: string;
};

const styles = {
  primary: "bg-blue-500 text-white shadow-[0_18px_40px_rgba(59,130,246,0.28)] hover:bg-blue-400",
  secondary:
    "border border-white/12 bg-white/8 text-[var(--foreground)] hover:border-blue-400/60 hover:bg-blue-500/10",
  ghost: "text-[var(--foreground)] hover:bg-white/8"
};

export function MagneticButton({
  children,
  href,
  variant = "primary",
  className = "",
  type = "button",
  disabled,
  "aria-label": ariaLabel
}: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 190, damping: 14 });
  const springY = useSpring(y, { stiffness: 190, damping: 14 });

  const onMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const baseClass = `magnetic inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-[var(--background)] md:min-h-12 ${styles[variant]} ${className}`;

  if (href) {
    return (
      <motion.span
        style={{ x: springX, y: springY }}
        onMouseMove={onMouseMove}
        onMouseLeave={reset}
        whileTap={{ scale: 0.97 }}
      >
        <Link className={baseClass} href={href}>
          {children}
        </Link>
      </motion.span>
    );
  }

  return (
    <motion.button
      type={type}
      className={baseClass}
      style={{ x: springX, y: springY }}
      onMouseMove={onMouseMove}
      onMouseLeave={reset}
      whileTap={{ scale: 0.97 }}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
