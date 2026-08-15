"use client";

import { useEffect, useState } from "react";

const GITHUB_URL = "https://github.com/Prajwal543";
// Replace this before publishing your site.
const LINKEDIN_URL = "https://www.linkedin.com/in/prajwal-chaudhary-b54bb0309";
// Replace this before publishing your site.
const EMAIL_ADDRESS = "chaudharyprajwal290@gmail.com";

const projects = [
  {
    name: "PaperTrail",
    description:
      "A book-focused web project and one of my ongoing experiments in building interfaces.",
    tech: ["JavaScript", "HTML", "CSS"],
    note: "pages from an idea → interface",
    rotate: "-1.2deg",
  },
  {
    name: "Timer",
    description:
      "A small timer project made while practicing useful interactions and clean, focused UI.",
    tech: ["JavaScript", "HTML", "CSS"],
    note: "tiny tool, lots of practice",
    rotate: "0.8deg",
  },
  {
    name: "Bookshop",
    description:
      "A bookshop interface project exploring layouts, browsing flows, and frontend fundamentals.",
    tech: ["HTML", "CSS", "JavaScript"],
    note: "currently polishing the details",
    rotate: "-0.5deg",
  },
  {
    name: "DockerPractice",
    description:
      "My notes and hands-on practice with Docker, containers, and development environments.",
    tech: ["Docker", "Linux"],
    note: "learning by trying things",
    rotate: "1deg",
  },
  {
    name: "Portfolio",
    description:
      "This personal corner of the web — a place to document projects and everything I am learning.",
    tech: ["Next.js", "TypeScript", "CSS"],
    note: "this notebook lives online",
    rotate: "-0.7deg",
  },
  {
    name: "Prajwal",
    description:
      "A personal repository from my learning journey and experiments with code.",
    tech: ["Code", "Practice"],
    note: "work in progress, as usual",
    rotate: "0.6deg",
  },
];

const skills: [string, string, string, string[]][] = [
  ["01", "Front-end", "Practicing", ["HTML", "CSS", "JavaScript", "React"]],
  ["02", "Programming", "Learning", ["Python", "C", "C++", "SQL"]],
  ["03", "DevOps & systems", "Exploring", ["Linux", "Docker", "Git", "DevOps"]],
  ["04", "Design", "Exploring", ["UI/UX", "Interface thinking"]],
];

const learning = [
  "Front-End Development",
  "React",
  "UI/UX",
  "Linux",
  "Docker & DevOps",
  "Python",
  "Better Web Design",
];
const sections = ["home", "about", "skills", "projects", "learning", "contact"];

function RetroWindow({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`retro-window ${className}`}>
      <div className="window-bar">
        <span>{title}</span>
        <span className="window-controls" aria-hidden="true">
          _ □ ×
        </span>
      </div>
      <div className="window-content">{children}</div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const scroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="taskbar">
        <a href="#home" className="start-button" onClick={closeMenu}>
          <span>▣</span> PRAJWAL.EXE
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {sections.map((section) => (
            <a key={section} href={`#${section}`}>
              {section === "home" ? "Home" : section}
            </a>
          ))}
        </nav>
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          MENU ≡
        </button>
      </header>
      <nav
        id="mobile-menu"
        className={`mobile-nav ${menuOpen ? "is-open" : ""}`}
        aria-label="Mobile navigation"
      >
        {sections.map((section) => (
          <a key={section} href={`#${section}`} onClick={closeMenu}>
            {section === "home" ? "Home" : section}
          </a>
        ))}
      </nav>

      <main>
        <section id="home" className="hero section-wrap">
          <div className="hero-doodle doodle-star">✦</div>
          <div className="hero-doodle doodle-smile">☻</div>
          <div className="paper-sheet hero-paper">
            <p className="handwriting blue-ink intro-note">
              hello, internet! I&apos;m
            </p>
            <h1>
              Prajwal
              <br />
              Chaudhary<span className="blinking-cursor">_</span>
            </h1>
            <p className="hero-kicker">
              CS STUDENT · FRONT-END LEARNER · CURIOUS HUMAN
            </p>
            <p className="hero-copy">
              I&apos;m a BSc CSIT student exploring front-end development,
              UI/UX, DevOps, Linux and Python — learning by building things.
            </p>
            <div className="button-row">
              <a className="retro-button primary" href="#projects">
                View my work <span>→</span>
              </a>
              <a
                className="retro-button"
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </div>
            <span className="paperclip" aria-hidden="true">
              ⌇
            </span>
            <span className="highlighter" aria-hidden="true" />
          </div>
          <p className="handwriting arrow-note">
            scroll down
            <br />
            for my notes ↓
          </p>
          <RetroWindow title="prajwal.exe" className="status-window">
            <p className="status-title">STATUS</p>
            <div className="dash" />
            <p>› learning...</p>
            <p>› building...</p>
            <p>› experimenting...</p>
            <p>
              › coffee.exe <span className="status-on">running</span>
            </p>
          </RetroWindow>
          <aside className="sticky-note">
            <span className="pin" />
            <p className="handwriting">currently learning...</p>
            <strong>how to turn ideas into useful little websites.</strong>
            <span className="sticky-heart">♥</span>
          </aside>
        </section>

        <section id="about" className="section-wrap section-space about-layout">
          <div className="section-label">
            <span>01</span> ABOUT_ME.TXT
          </div>
          <article className="lined-paper about-paper">
            <h2>About me</h2>
            <p>
              I&apos;m a BSc CSIT student interested in how technology works and
              how ideas can be turned into useful interfaces. I&apos;m currently
              focused on learning front-end development while exploring UI/UX,
              DevOps, Linux and Python.
            </p>
            <p>
              I enjoy building small projects, experimenting with interfaces and
              learning through hands-on practice.
            </p>
            <span className="handwriting side-note">still learning :)</span>
          </article>
          <div className="about-scribble">
            <span className="scribble-arrow">↙</span>
            <p className="handwriting">
              build → break
              <br />→ learn → repeat
            </p>
          </div>
          <RetroWindow title="README.txt" className="readme-window">
            <p>
              <b>Hi!</b> This is my growing digital notebook.
            </p>
            <p>There&apos;s always one more thing I&apos;m excited to learn.</p>
            <span className="pixel-line">████████░░</span>
          </RetroWindow>
        </section>

        <section id="skills" className="section-wrap section-space">
          <div className="section-heading">
            <div className="section-label">
              <span>02</span> TOOLBOX.DAT
            </div>
            <h2>
              Things I&apos;m learning
              <br />
              <em>&amp; practicing</em>
            </h2>
            <p className="handwriting">
              no made-up percentages here — just honest progress.
            </p>
          </div>
          <div className="skills-grid">
            {skills.map(([number, title, state, items]) => (
              <article className="skill-card" key={title}>
                <div className="skill-top">
                  <span className="skill-number">{number}</span>
                  <span className="skill-state">{state}</span>
                </div>
                <h3>{title}</h3>
                <div className="skill-tags">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="projects-section section-space">
          <div className="section-wrap">
            <div className="section-heading projects-heading">
              <div>
                <div className="section-label">
                  <span>03</span> PROJECTS/
                </div>
                <h2>
                  Little things I&apos;ve
                  <br />
                  <em>been building</em>
                </h2>
              </div>
              <p className="handwriting">
                click a card to inspect
                <br />
                the source code ↘
              </p>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <article
                  className="project-card"
                  key={project.name}
                  style={{ "--tilt": project.rotate } as React.CSSProperties}
                >
                  <span className="tape" aria-hidden="true" />
                  <p className="project-number">PROJECT_NOTE</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <p className="project-note handwriting">{project.note}</p>
                  <a
                    href={`${GITHUB_URL}/${project.name}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.name} on GitHub`}
                  >
                    Open on GitHub <span>↗</span>
                  </a>
                </article>
              ))}
            </div>
            <a
              className="github-stamp"
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
            >
              ⌘ OPEN MY GITHUB ↗
            </a>
          </div>
        </section>

        <section
          id="learning"
          className="section-wrap section-space learning-layout"
        >
          <div>
            <div className="section-label">
              <span>04</span> STUDY_MODE.EXE
            </div>
            <h2>
              Currently
              <br />
              <em>learning...</em>
            </h2>
            <p className="learning-lead">
              An always-changing checklist of things I&apos;m curious about
              right now.
            </p>
            <p className="handwriting learning-annotation">
              more to add tomorrow, probably.
            </p>
          </div>
          <RetroWindow
            title="learning_progress.log"
            className="learning-window"
          >
            <p className="terminal-title">TODAY&apos;S STUDY QUEUE</p>
            {learning.map((item, index) => (
              <label key={item} className="learning-item">
                <input
                  type="checkbox"
                  defaultChecked={index === 0 || index === 3}
                />
                <span>{item}</span>
                <small>
                  {index === 0
                    ? "practicing"
                    : index === 3
                      ? "exploring"
                      : "next up"}
                </small>
              </label>
            ))}
            <p className="terminal-cursor">
              C:\learn&gt; <span>_</span>
            </p>
          </RetroWindow>
        </section>

        <section id="contact" className="contact-section section-space">
          <div className="section-wrap contact-paper lined-paper">
            <div>
              <div className="section-label">
                <span>05</span> SEND_A_NOTE
              </div>
              <h2>Want to say hi?</h2>
              <p>
                I&apos;m always happy to connect, talk about projects,
                technology or random UI ideas.
              </p>
              <p className="handwriting contact-hand">
                my inbox is a friendly place →
              </p>
            </div>
            <div className="contact-actions">
              <a
                className="retro-button primary"
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <a
                className="retro-button"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              <a className="email-link" href={`mailto:${EMAIL_ADDRESS}`}>
                ✉ {EMAIL_ADDRESS}
              </a>
              <p className="replace-note"> </p>
            </div>
          </div>
        </section>
      </main>
      <footer>
        Made with curiosity, caffeine &amp; questionable amounts of CSS.{" "}
        <span>© 2026 Prajwal Chaudhary</span>
      </footer>
      {showTop && (
        <button
          className="to-top"
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll back to top"
        >
          ↑
        </button>
      )}
    </>
  );
}
