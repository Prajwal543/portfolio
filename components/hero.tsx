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
      className="relative mx-auto aspect-[4/3] w-full max-w-[420px] lg:aspect-square lg:max-w-[500px]"
      initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    >
      <div className="glass absolute inset-0 overflow-hidden rounded-[1.5rem] md:rounded-[2rem]">
        <div className="absolute inset-0 grid-bg opacity-80" />
        <motion.div
          className="absolute left-5 top-5 h-14 w-14 rounded-2xl border border-white/10 bg-white/8 md:left-8 md:top-8 md:h-20 md:w-20 md:rounded-3xl"
          animate={{ y: [0, -16, 0], rotate: [0, 7, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-7 right-6 h-16 w-16 rounded-full border border-blue-400/25 bg-blue-500/15 md:bottom-10 md:right-8 md:h-24 md:w-24"
          animate={{ y: [0, 18, 0], x: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="absolute inset-x-4 bottom-4 top-10 rounded-[1.2rem] border border-white/12 bg-[#0f0f14]/90 p-4 shadow-2xl md:inset-x-10 md:bottom-10 md:top-16 md:rounded-[1.6rem] md:p-5">
          <div className="mb-4 flex gap-2 md:mb-5">
            <span className="size-2.5 rounded-full bg-red-400 md:size-3" />
            <span className="size-2.5 rounded-full bg-yellow-300 md:size-3" />
            <span className="size-2.5 rounded-full bg-emerald-400 md:size-3" />
          </div>
          <div className="space-y-2.5 font-mono text-xs text-zinc-400 md:space-y-4 md:text-sm">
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
    <section id="home" className="relative overflow-hidden pb-16 pt-24 md:min-h-screen md:pb-20 md:pt-32 lg:pt-36">
      <motion.div
        className="absolute left-[-18%] top-20 h-64 w-64 bg-blue-500/10 blur-3xl md:h-72 md:w-72"
        style={{ y }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute right-[-18%] top-1/3 h-72 w-72 bg-white/7 blur-3xl md:right-[-10%] md:h-80 md:w-80"
        animate={{ x: [0, -30, 0], y: [0, 25, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      <div className="section-shell grid items-center gap-10 lg:grid-cols-[0.84fr_1.16fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
          className="relative z-10 order-1 lg:order-2"
        >
          <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-300 md:px-4 md:text-sm">
            <Rocket size={16} className="text-blue-400" />
            Available for meaningful web projects
          </div>
          <h1 className="text-balance text-4xl font-bold leading-[1.04] sm:text-5xl md:text-6xl lg:text-7xl">
            Hi, I&apos;m Prajwal Chaudhary
          </h1>
          <p className="mt-5 text-base font-semibold text-zinc-300 sm:text-lg md:text-2xl">
            Full Stack Developer • CSIT Student • UI Enthusiast
          </p>
          <p className="mt-3 text-lg font-medium md:text-xl">
            <TypingText />
          </p>
          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400 md:text-lg md:leading-8">
            I create modern, fast, and scalable web applications that combine beautiful design with efficient functionality.
          </p>

          <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
            <MagneticButton href="#projects" className="w-full sm:w-auto">View Projects</MagneticButton>
            <MagneticButton href="/resume.pdf" variant="secondary" className="w-full sm:w-auto">
              <Download size={18} /> Download Resume
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost" className="w-full sm:w-auto">Contact Me</MagneticButton>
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

        <div className="order-2 lg:order-1">
          <DeveloperAvatar />
        </div>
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
