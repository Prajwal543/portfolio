"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { coursework } from "@/lib/data";
import { fadeUp, staggerContainer, viewport } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

export function Education() {
  return (
    <section id="education" className="section-shell py-16 md:py-24">
      <SectionHeading
        eyebrow="Education"
        title="Computer science fundamentals with a web development edge."
      />

      <motion.div
        className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:gap-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <motion.div variants={fadeUp} className="glass rounded-2xl p-6 md:rounded-3xl md:p-8">
          <div className="mb-6 grid size-12 place-items-center rounded-2xl bg-blue-500/12 text-blue-400 md:mb-8 md:size-14">
            <GraduationCap size={28} />
          </div>
          <h3 className="text-2xl font-bold md:text-3xl">BSc CSIT</h3>
          <p className="mt-3 flex items-center gap-2 text-zinc-400">
            <MapPin size={17} className="text-blue-400" /> Nepal
          </p>
          <p className="mt-6 inline-flex rounded-full border border-blue-400/35 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
            Current Student
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="rounded-2xl border border-white/10 bg-[var(--card)] p-5 md:rounded-3xl md:p-8">
          <h3 className="text-2xl font-bold">Relevant Coursework</h3>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {coursework.map((course) => (
              <motion.div
                key={course}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-300 md:text-base"
                whileHover={{ y: -4, borderColor: "rgba(59,130,246,0.5)" }}
              >
                {course}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
