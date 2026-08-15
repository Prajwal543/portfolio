"use client";

import { motion } from "framer-motion";
import { timeline } from "@/lib/data";
import { fadeUp, staggerContainer, viewport } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

export function Experience() {
  return (
    <section id="experience" className="bg-[var(--secondary)] py-16 md:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Experience"
          title="Learning in public, building with intent."
          description="My current experience is project-led: studying core CS concepts, building personal products, and exploring modern application architecture."
        />

        <motion.div
          className="relative ml-2 space-y-4 border-l border-white/10 pl-6 md:ml-3 md:space-y-6 md:pl-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {timeline.map((item) => (
            <motion.article
              key={item.title}
              variants={fadeUp}
              className="relative rounded-2xl border border-white/10 bg-[var(--card)] p-5 md:rounded-3xl md:p-6"
              whileHover={{ x: 8, borderColor: "rgba(59,130,246,0.45)" }}
            >
              <span className="absolute -left-[42px] top-7 grid size-9 place-items-center rounded-full border border-blue-400/40 bg-[var(--background)] text-blue-400 md:-left-[49px] md:top-8 md:size-10">
                <item.icon size={18} />
              </span>
              <h3 className="text-xl font-bold md:text-2xl">{item.title}</h3>
              <p className="mt-3 leading-7 text-zinc-400">{item.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
