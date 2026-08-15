"use client";

import { motion } from "framer-motion";
import { passions, stats } from "@/lib/data";
import { fadeUp, staggerContainer, viewport } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

export function About() {
  return (
    <section id="about" className="section-shell py-16 md:py-24">
      <SectionHeading
        eyebrow="About"
        title="A CSIT student shaping ideas into polished web experiences."
        description="I am a BSc CSIT student from Nepal, passionate about software development and continuously learning modern technologies. My goal is to build impactful digital products that feel clear, fast, and useful."
      />

      <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
        <motion.div
          className="glass rounded-2xl p-5 md:rounded-3xl md:p-8"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          transition={{ duration: 0.65 }}
        >
          <p className="text-base leading-8 text-zinc-300 md:text-xl md:leading-9">
            I enjoy transforming ideas into beautiful digital experiences, from the first interface sketch to the backend logic that makes the product reliable. I am learning by building: React interfaces, REST APIs, database-backed features, and deployment-ready workflows.
          </p>
          <p className="mt-5 text-sm leading-7 text-zinc-400 md:text-base md:leading-8">
            What drives me is the craft of making technology feel simple. I care about responsive layouts, accessible interactions, thoughtful motion, and clean code that can grow as the project grows.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 gap-3 md:gap-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="card-line rounded-2xl border border-white/10 bg-[var(--card)] p-4 md:rounded-3xl md:p-6"
              whileHover={{ y: -6, borderColor: "rgba(59,130,246,0.55)" }}
            >
              <div className="text-3xl font-bold text-blue-400 md:text-4xl">{stat.value}</div>
              <p className="mt-2 text-xs leading-5 text-zinc-400 md:mt-3 md:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="mt-7 flex flex-wrap gap-2.5 md:gap-3"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {passions.map((item) => (
          <motion.span
            key={item}
            variants={fadeUp}
            className="rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-zinc-300 md:px-4 md:text-sm"
            whileHover={{ y: -3, color: "#ffffff", borderColor: "rgba(59,130,246,0.55)" }}
          >
            {item}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
}
