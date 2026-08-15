"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skillGroups } from "@/lib/data";
import { fadeUp, staggerContainer, viewport } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

function SkillDial({ value }: { value: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const circumference = 2 * Math.PI * 38;

  return (
    <div ref={ref} className="relative grid size-18 shrink-0 place-items-center md:size-24">
      <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
        <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
        <motion.circle
          cx="50"
          cy="50"
          r="38"
          fill="none"
          stroke="#3B82F6"
          strokeLinecap="round"
          strokeWidth="8"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={inView ? { strokeDashoffset: circumference - (value / 100) * circumference } : undefined}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </svg>
      <span className="text-sm font-bold text-blue-400">{value}%</span>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="bg-[var(--secondary)] py-16 md:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Skills"
          title="A practical stack for clean, responsive, interactive products."
          description="Each skill card pairs the tools I use now with the technologies I am actively sharpening."
        />

        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {skillGroups.map((group) => (
            <motion.article
              key={group.title}
              variants={fadeUp}
              className="card-line group rounded-2xl border border-white/10 bg-[var(--card)] p-5 transition-colors hover:border-blue-400/50 md:rounded-3xl md:p-6"
              whileHover={{ y: -8 }}
            >
              <div className="mb-5 flex items-start justify-between gap-3 md:mb-6 md:gap-4">
                <div>
                  <div className="mb-4 grid size-11 place-items-center rounded-2xl bg-blue-500/12 text-blue-400 md:size-12">
                    <group.icon size={22} />
                  </div>
                  <h3 className="text-xl font-bold md:text-2xl">{group.title}</h3>
                </div>
                <SkillDial value={group.progress} />
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-400 transition group-hover:text-zinc-200 md:text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
