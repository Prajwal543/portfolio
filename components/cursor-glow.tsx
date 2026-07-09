"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function CursorGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const smoothX = useSpring(x, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(y, { stiffness: 90, damping: 24 });

  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX - 220);
      y.set(event.clientY - 220);
    };

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [x, y]);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-0 hidden h-110 w-110 rounded-full bg-blue-500/12 blur-3xl md:block"
        style={{ x: smoothX, y: smoothY }}
        aria-hidden="true"
      />
      <div className="noise" aria-hidden="true" />
    </>
  );
}
