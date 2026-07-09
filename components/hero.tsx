"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail, Rocket } from "lucide-react";
import { useEffect, useState } from "react";
import { typingRoles } from "@/lib/data";
import { MagneticButton } from "./magnetic-button";

function TypingText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const role = typingRoles[roleIndex];
    const delay = deleting ? 34 : 64;
    const timeout = window.setTimeout(() => {
      if (!deleting && text === role) {
        window.setTimeout(() => setDeleting(true), 900);
        return;
      }

      if (deleting && text === "") {
        setDeleting(false);
        setRoleIndex((current) => (current + 1) % typingRoles.length);
        return;
      }

      setText(role.slice(0, deleting ? text.length - 1 : text.length + 1));
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [deleting, roleIndex, text]);

  return (
    <span className="inline-flex min-h-8 items-center text-blue-400">
      {text}
      <span className="ml-1 h-6 w-px animate-pulse bg-blue-400" />
    </span>
  );
}

function DeveloperAvatar() {
  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-[510px]"
      initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    >
      <motion.div
        className="absolute inset-10 rounded-full border border-blue-400/20 bg-blue-500/10 blur-2xl"
        animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.72, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="glass absolute inset-0 overflow-hidden rounded-[2rem]">
        <div className="absolute inset-0 grid-bg opacity-80" />
        <motion.div
          className="absolute left-8 top-8 h-20 w-20 rounded-3xl border border-white/10 bg-white/8"
          animate={{ y: [0, -16, 0], rotate: [0, 7, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-10 right-8 h-24 w-24 rounded-full border border-blue-400/25 bg-blue-500/15"
          animate={{ y: [0, 18, 0], x: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="absolute inset-x-10 bottom-10 top-16 rounded-[1.6rem] border border-white/12 bg-[#0f0f14]/88 p-5 shadow-2xl">
          <div className="mb-5 flex gap-2">
            <span className="size-3 rounded-full bg-red-400" />
            <span className="size-3 rounded-full bg-yellow-300" />
            <span className="size-3 rounded-full bg-emerald-400" />
          </div>
          <div className="space-y-4 font-mono text-sm text-zinc-400">
            <p><span className="text-blue-400">const</span> developer = {"{"}</p>
            <p className="pl-5">name: <span className="text-white">&quot;Prajwal&quot;</span>,</p>
            <p className="pl-5">stack: <span className="text-white">&quot;Full Stack&quot;</span>,</p>
            <p className="pl-5">location: <span className="text-white">&quot;Nepal&quot;</span>,</p>
            <p className="pl-5">focus: <span className="text-white">&quot;Clean products&quot;</span></p>
            <p>{"}"}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 90]);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pb-20 pt-32 md:pt-40">
      <motion.div
        className="absolute left-[-12%] top-20 h-72 w-72 rounded-full bg-blue-500/12 blur-3xl"
        style={{ y }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute right-[-10%] top-1/3 h-80 w-80 rounded-full bg-white/8 blur-3xl"
        animate={{ x: [0, -30, 0], y: [0, 25, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      <div className="section-shell grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">
        <DeveloperAvatar />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">
            <Rocket size={16} className="text-blue-400" />
            Available for meaningful web projects
          </div>
          <h1 className="text-balance text-5xl font-bold leading-[1.02] md:text-7xl lg:text-8xl">
            Hi, I&apos;m Prajwal Chaudhary
          </h1>
          <p className="mt-6 text-xl font-semibold text-zinc-300 md:text-2xl">
            Full Stack Developer • CSIT Student • UI Enthusiast
          </p>
          <p className="mt-3 text-lg font-medium md:text-xl">
            <TypingText />
          </p>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-400">
            I create modern, fast, and scalable web applications that combine beautiful design with efficient functionality.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <MagneticButton href="#projects">View Projects</MagneticButton>
            <MagneticButton href="/resume.pdf" variant="secondary">
              <Download size={18} /> Download Resume
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">Contact Me</MagneticButton>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {[
              { label: "GitHub", icon: Github, href: "https://github.com/" },
              { label: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/" },
              { label: "Email", icon: Mail, href: "mailto:prajwal@example.com" }
            ].map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="grid size-12 place-items-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-blue-400/60 hover:text-blue-400"
                whileHover={{ y: -4, scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
              >
                <item.icon size={19} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-sm text-zinc-500 md:flex"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        Scroll <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}
