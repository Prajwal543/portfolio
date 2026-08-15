"use client";

import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import { fadeUp, viewport } from "@/lib/motion";
import { MagneticButton } from "./magnetic-button";

export function Contact() {
  return (
    <section id="contact" className="section-shell py-16 md:py-24">
      <motion.div
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-[var(--card)] p-5 md:rounded-[2rem] md:p-10"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        transition={{ duration: 0.7 }}
      >
        <div className="absolute right-[-15%] top-[-30%] h-80 w-80 bg-blue-500/10 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-blue-400">
              Contact
            </p>
            <h2 className="text-balance text-3xl font-bold leading-tight md:text-6xl">
              Let&apos;s Build Something Amazing Together
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-zinc-400 md:mt-6 md:text-lg md:leading-8">
              Have an idea, project, collaboration, or opportunity? I would love
              to hear about it and explore how to turn it into a polished
              digital experience.
            </p>
            <a
              href="mailto:chaudharyprajwal290@gmail.com"
              className="mt-8 inline-flex max-w-full items-center gap-3 break-all text-sm text-zinc-300 transition hover:text-blue-400 md:text-base"
            >
              <span className="grid size-11 place-items-center rounded-full bg-blue-500/12 text-blue-400">
                <Mail size={18} />
              </span>
              chaudharyprajwal290@gmail.com
            </a>
          </div>

          <form
            className="grid gap-4"
            action="mailto:chaudharyprajwal290@gmail.com"
          >
            <label className="grid gap-2">
              <span className="text-sm font-medium text-zinc-300">Name</span>
              <input
                className="min-h-12 rounded-2xl border border-white/10 bg-white/5 px-4 text-[var(--foreground)] outline-none transition placeholder:text-zinc-600 focus:border-blue-400 md:min-h-13"
                name="name"
                placeholder="Your name"
                required
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-zinc-300">Email</span>
              <input
                className="min-h-12 rounded-2xl border border-white/10 bg-white/5 px-4 text-[var(--foreground)] outline-none transition placeholder:text-zinc-600 focus:border-blue-400 md:min-h-13"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-zinc-300">Message</span>
              <textarea
                className="min-h-32 resize-y rounded-2xl border border-white/10 bg-white/5 p-4 text-[var(--foreground)] outline-none transition placeholder:text-zinc-600 focus:border-blue-400 md:min-h-36"
                name="message"
                placeholder="Tell me what you want to build"
                required
              />
            </label>
            <div className="pt-2">
              <MagneticButton type="submit" className="w-full sm:w-auto">
                <Send size={18} /> Send Message
              </MagneticButton>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
