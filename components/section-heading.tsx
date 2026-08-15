"use client";

import { motion } from "framer-motion";
import { fadeUp, viewport } from "@/lib/motion";

export function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      className="mb-8 max-w-3xl md:mb-12"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-blue-400 md:text-sm">{eyebrow}</p>
      <h2 className="text-balance text-3xl font-bold leading-tight md:text-5xl lg:text-6xl">{title}</h2>
      {description ? <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400 md:mt-5 md:text-lg md:leading-8">{description}</p> : null}
    </motion.div>
  );
}
