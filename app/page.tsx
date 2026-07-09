"use client";

import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { CursorGlow } from "@/components/cursor-glow";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { GitHubSection } from "@/components/github-section";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Projects } from "@/components/projects";
import { ScrollProgress } from "@/components/scroll-progress";
import { Skills } from "@/components/skills";
import { ThemeProvider } from "@/components/theme-provider";

export default function Home() {
  return (
    <ThemeProvider>
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <GitHubSection />
        <Contact />
      </main>
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-zinc-500">
        Made with <span className="text-blue-400">love</span> by Prajwal Chaudhary
      </footer>
    </ThemeProvider>
  );
}
