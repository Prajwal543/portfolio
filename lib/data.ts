import {
  Atom,
  Blocks,
  BookOpen,
  Bot,
  Brain,
  Code2,
  Database,
  Github,
  GraduationCap,
  Layers3,
  MonitorSmartphone,
  Palette,
  Server,
  Terminal,
  Wrench
} from "lucide-react";

export const navItems = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Education",
  "Contact"
];

export const typingRoles = [
  "Full Stack Developer",
  "React Developer",
  "CSIT Student",
  "Lifelong Learner"
];

export const stats = [
  { label: "Years Learning", value: "2+" },
  { label: "Projects Built", value: "8+" },
  { label: "GitHub Repositories", value: "15+" },
  { label: "Technologies Learned", value: "18+" }
];

export const passions = [
  "Frontend Development",
  "Backend Development",
  "UI/UX",
  "React",
  "JavaScript",
  "Learning new technologies",
  "Problem Solving",
  "Open Source"
];

export const skillGroups = [
  {
    title: "Frontend",
    icon: MonitorSmartphone,
    skills: ["HTML5", "CSS3", "JavaScript ES6+", "React", "Responsive Design"],
    progress: 86
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express.js", "REST APIs", "Authentication"],
    progress: 72
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "MongoDB Learning", "Data Modeling"],
    progress: 64
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Docker", "Linux Ubuntu"],
    progress: 78
  },
  {
    title: "Languages",
    icon: Code2,
    skills: ["JavaScript", "TypeScript Learning", "SQL", "C/C++ Basics"],
    progress: 74
  },
  {
    title: "Learning",
    icon: Brain,
    skills: ["Next.js", "TypeScript", "AI Integrations", "Cloud Deployment"],
    progress: 58
  }
];

export const projects = [
  {
    title: "PaperTrail",
    description:
      "Bookstore website built with HTML, CSS, and JavaScript, focused on a clean shopping experience and responsive browsing.",
    icon: BookOpen,
    features: ["Responsive UI", "Shopping cart", "Book categories", "JSON data", "Clean interface"],
    tech: ["HTML5", "CSS3", "JavaScript", "JSON"],
    accent: "from-blue-500/20 to-cyan-400/10"
  },
  {
    title: "Neon Arena",
    description:
      "Modern gaming website with frontend and backend integration, dynamic pages, and interactive user flows.",
    icon: Blocks,
    features: ["Authentication", "Interactive UI", "Dynamic pages", "API integration"],
    tech: ["React", "Node.js", "Express", "REST API"],
    accent: "from-fuchsia-500/16 to-blue-500/12"
  },
  {
    title: "Warehouse Robot",
    description:
      "Concept project exploring warehouse automation using RFID checkpoints, smart navigation, and task routing.",
    icon: Bot,
    features: ["RFID checkpoints", "Smart navigation", "Automation logic", "Concept modeling"],
    tech: ["IoT Concept", "Automation", "RFID", "Systems"],
    accent: "from-emerald-500/16 to-blue-500/12"
  }
];

export const timeline = [
  {
    title: "BSc CSIT Journey",
    description: "Currently pursuing BSc CSIT in Nepal with a strong focus on software development fundamentals.",
    icon: GraduationCap
  },
  {
    title: "Personal Projects",
    description: "Actively building projects that blend clean interfaces, useful functionality, and responsive design.",
    icon: Layers3
  },
  {
    title: "Backend and Cloud",
    description: "Learning backend architecture, REST APIs, deployment workflows, and scalable application patterns.",
    icon: Server
  },
  {
    title: "AI Powered Apps",
    description: "Exploring AI integrations that make web applications more helpful, adaptive, and product-minded.",
    icon: Atom
  }
];

export const coursework = [
  "Data Structures",
  "Database Management",
  "Operating Systems",
  "Computer Networks",
  "Artificial Intelligence",
  "Web Development"
];

export const repoCards = [
  { name: "papertrail", lang: "JavaScript", description: "Responsive bookstore interface with cart flows." },
  { name: "neon-arena", lang: "React", description: "Gaming web app with dynamic pages and APIs." },
  { name: "portfolio", lang: "TypeScript", description: "Animated portfolio built with Next.js." }
];

export const socials = [
  { label: "GitHub", href: "https://github.com/", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/", icon: Palette },
  { label: "Email", href: "mailto:prajwal@example.com", icon: Terminal }
];
