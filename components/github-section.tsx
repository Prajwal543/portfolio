"use client";

import { motion } from "framer-motion";
import { Code2, GitFork, Github, Star } from "lucide-react";
import { repoCards } from "@/lib/data";
import { fadeUp, staggerContainer, viewport } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

const weeks = Array.from({ length: 44 }, (_, week) =>
  Array.from({ length: 7 }, (_, day) => {
    const value = (week * 3 + day * 7 + (week % 5)) % 5;
    return value;
  })
);

export function GitHubSection() {
  return (
    <section className="bg-[var(--secondary)] py-16 md:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="GitHub"
          title="A growing trail of experiments, projects, and practice."
          description="The contribution graph and cards are designed as a clean showcase area and can be connected to live GitHub data later."
        />

        <motion.div
          className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.div variants={fadeUp} className="rounded-2xl border border-white/10 bg-[var(--card)] p-4 md:rounded-3xl md:p-6">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="text-xl font-bold">Contribution Activity</h3>
              <Github className="text-blue-400" size={22} />
            </div>
            <div className="overflow-x-auto pb-2">
              <div className="grid min-w-155 grid-flow-col grid-rows-7 gap-1.5">
                {weeks.flat().map((value, index) => (
                  <motion.span
                    key={index}
                    className="size-3 rounded-[3px]"
                    style={{
                      backgroundColor:
                        value === 0
                          ? "rgba(255,255,255,0.07)"
                          : `rgba(59,130,246,${0.18 + value * 0.16})`
                    }}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.0015 }}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {[
              { label: "Repositories", value: "15+", icon: GitFork },
              { label: "Top Language", value: "JS", icon: Code2 },
              { label: "Focus", value: "React", icon: Star }
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-[var(--card)] p-5 md:rounded-3xl">
                <stat.icon size={20} className="mb-4 text-blue-400" />
                <div className="text-3xl font-bold">{stat.value}</div>
                <p className="mt-1 text-sm text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-5 grid gap-4 md:mt-6 md:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {repoCards.map((repo) => (
            <motion.a
              key={repo.name}
              href="https://github.com/"
              variants={fadeUp}
              className="rounded-2xl border border-white/10 bg-[var(--card)] p-5 transition hover:border-blue-400/50 md:rounded-3xl md:p-6"
              whileHover={{ y: -7 }}
            >
              <div className="mb-5 flex items-center justify-between">
                <Github size={21} className="text-blue-400" />
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400">{repo.lang}</span>
              </div>
              <h3 className="text-xl font-bold">{repo.name}</h3>
              <p className="mt-3 leading-7 text-zinc-400">{repo.description}</p>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
