"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/lib/data";
import { fadeUp, staggerContainer, viewport } from "@/lib/motion";
import { MagneticButton } from "./magnetic-button";
import { SectionHeading } from "./section-heading";

export function Projects() {
  return (
    <section id="projects" className="section-shell py-16 md:py-24">
      <SectionHeading
        eyebrow="Projects"
        title="Selected builds with crisp interfaces and useful interaction."
        description="A snapshot of the projects I am using to grow from student developer to production-minded builder."
      />

      <motion.div
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            variants={fadeUp}
            className={`card-line group relative overflow-hidden rounded-2xl border border-white/10 bg-[var(--card)] p-5 md:rounded-3xl md:p-6 ${index === 0 ? "md:col-span-2 lg:col-span-1" : ""}`}
            whileHover={{ y: -10 }}
          >
            <div className={`absolute inset-x-0 top-0 h-40 bg-gradient-to-br ${project.accent} opacity-80 blur-2xl`} />
            <div className="relative">
              <div className="mb-7 flex items-center justify-between">
                <div className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/8 text-blue-400 md:size-14">
                  <project.icon size={26} />
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400">
                  Featured
                </span>
              </div>

              <h3 className="text-2xl font-bold md:text-3xl">{project.title}</h3>
              <p className="mt-4 leading-7 text-zinc-400 md:min-h-28">{project.description}</p>

              <div className="mt-5 space-y-2">
                {project.features.map((feature) => (
                  <motion.div
                    key={feature}
                    className="flex items-center gap-3 text-sm text-zinc-300"
                    initial={{ opacity: 0.72 }}
                    whileHover={{ x: 4, opacity: 1 }}
                  >
                    <span className="size-1.5 rounded-full bg-blue-400" />
                    {feature}
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="rounded-full bg-white/7 px-3 py-1.5 text-xs text-zinc-400">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap">
                <MagneticButton href="https://github.com/" variant="secondary" className="min-h-11 w-full px-4 sm:w-auto">
                  <Github size={17} /> GitHub
                </MagneticButton>
                <MagneticButton href="#" variant="ghost" className="min-h-11 w-full px-4 sm:w-auto">
                  <ExternalLink size={17} /> Live Demo
                </MagneticButton>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
