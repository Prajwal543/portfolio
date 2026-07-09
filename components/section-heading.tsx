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
      className="mb-10 max-w-3xl"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-blue-400">{eyebrow}</p>
      <h2 className="text-balance text-4xl font-bold leading-tight md:text-6xl">{title}</h2>
      {description ? <p className="mt-5 text-lg leading-8 text-zinc-400">{description}</p> : null}
    </motion.div>
  );
}
