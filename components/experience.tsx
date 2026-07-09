"use client";

import { motion } from "framer-motion";
import { timeline } from "@/lib/data";
import { fadeUp, staggerContainer, viewport } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

export function Experience() {
  return (
    <section id="experience" className="bg-(--secondary) py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Experience"
          title="Learning in public, building with intent."
          description="My current experience is project-led: studying core CS concepts, building personal products, and exploring modern application architecture."
        />

        <motion.div
          className="relative ml-3 space-y-6 border-l border-white/10 pl-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {timeline.map((item) => (
            <motion.article
              key={item.title}
              variants={fadeUp}
              className="relative rounded-3xl border border-white/10 bg-(--card) p-6"
              whileHover={{ x: 8, borderColor: "rgba(59,130,246,0.45)" }}
            >
              <span className="absolute -left-12.25 top-8 grid size-10 place-items-center rounded-full border border-blue-400/40 bg-(--background) text-blue-400">
                <item.icon size={18} />
              </span>
              <h3 className="text-2xl font-bold">{item.title}</h3>
              <p className="mt-3 leading-7 text-zinc-400">{item.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
