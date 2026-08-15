"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { navItems } from "@/lib/data";
import { useTheme } from "./theme-provider";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { scrollY } = useScroll();
  const background = useTransform(scrollY, [0, 80], ["rgba(11,11,15,0)", "rgba(11,11,15,0.72)"]);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b border-white/0 px-3 py-3 backdrop-blur-xl md:px-4 md:py-4"
      style={{ background }}
    >
      <nav className="section-shell flex items-center justify-between">
        <Link href="#home" className="font-space text-base font-bold md:text-lg">
          Prajwal<span className="text-blue-400">.</span>
        </Link>

        <div className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-white/5 p-1 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="rounded-full px-3.5 py-2 text-sm text-zinc-400 transition hover:bg-white/8 hover:text-white"
            >
              {item}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-[var(--foreground)] transition hover:border-blue-400/60 md:size-11"
            aria-label="Toggle color theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 xl:hidden md:size-11"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="section-shell mt-3 grid gap-1 rounded-2xl border border-white/10 bg-[var(--card)] p-2 shadow-2xl xl:hidden"
          >
            {navItems.map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-zinc-300 hover:bg-white/8"
              >
                {item}
              </Link>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
