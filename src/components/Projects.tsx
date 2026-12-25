import { useState } from "react";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";

type Category = "All" | "Full-Stack" | "AI / ML" | "Java & Systems";
const categories: Category[] = ["All", "Full-Stack", "AI / ML", "Java & Systems"];

const projects = [
  {
    title: "Hackathon GitWorkflow",
    category: "Full-Stack" as const,
    desc: "Full-stack hackathon operations platform that automates team registration, GitHub repository provisioning, collaborator invites, email notifications, and admin tracking dashboards.",
    tags: ["Node.js", "Express", "MongoDB", "GitHub API", "BullMQ", "Docker"],
    accent: "from-primary/30 to-accent/20",
    github: "https://github.com/yogesh-naik2003/HackathonGitworkflow",
  },
  {
    title: "AI Legal Aid Ecosystem",
    category: "AI / ML" as const,
    desc: "Legal assistance platform connecting clients and lawyers with authentication, profile management, direct messaging, case tracking, legal resources, and an AI assistant flow.",
    tags: ["Flask", "MySQL", "Tailwind CSS", "JavaScript", "Three.js"],
    accent: "from-accent/30 to-primary/20",
    github: "https://github.com/yogesh-naik2003/AI-Legal-Aid-Ecosystem",
  },
  {
    title: "DevBurn AI Platform",
    category: "AI / ML" as const,
    desc: "AI developer burnout prediction platform with a React dashboard, Flask REST API, JWT auth, retraining endpoints, model diagnostics, and regression model comparison.",
    tags: ["React", "Flask", "Python", "XGBoost", "JWT", "Docker"],
    accent: "from-primary/30 to-accent/20",
    github: "https://github.com/yogesh-naik2003/DevBurn-AI-Platform",
  },
  {
    title: "ZONEX Meeting Platform",
    category: "Full-Stack" as const,
    desc: "Full-stack real-time meeting platform with video/audio calling, chat, screen sharing, whiteboard collaboration, breakout rooms, polls, waiting room approval, and recording.",
    tags: ["React", "Node.js", "Express", "Socket.IO", "WebRTC", "MongoDB"],
    accent: "from-accent/30 to-primary/20",
    github: "https://github.com/yogesh-naik2003/ZONEX-MEETING-PLATFORM",
  },
  {
    title: "MediVision AI",
    category: "AI / ML" as const,
    desc: "React and Vite prototype for an AI-assisted medical imaging workflow with role-based workspaces for radiologists, doctors, admins, technicians, and patients, plus scan upload and viewer tools.",
    tags: ["React", "Vite", "JavaScript", "Medical AI", "CSS"],
    accent: "from-primary/30 to-accent/20",
    github: "https://github.com/yogesh-naik2003/AV26-066",
  },
  {
    title: "ModGPT",
    category: "AI / ML" as const,
    desc: "Full-stack AI chat application featuring real-time streaming responses, persistent thread management, and customizable AI model settings.",
    tags: ["JavaScript", "AI Chat", "Streaming", "CSS", "HTML"],
    accent: "from-primary/30 to-accent/20",
    github: "https://github.com/yogesh-naik2003/ModGPT",
  },
  {
    title: "Zerodha Clone",
    category: "Full-Stack" as const,
    desc: "Full-stack trading application with a public landing app, authenticated trading dashboard (watchlist, orders, holdings, positions, funds, charts), and Express + MongoDB backend with JWT auth.",
    tags: ["React", "Express", "MongoDB", "JWT", "JavaScript"],
    accent: "from-accent/30 to-primary/20",
    github: "https://github.com/yogesh-naik2003/Zerodha-clone",
  },
  {
    title: "Real-Time Online Voting System",
    category: "Java & Systems" as const,
    desc: "Secure Java election platform with voter registration, admin approval, one-vote enforcement, live results, audit logs, grievance handling, and report exports.",
    tags: ["Java", "JSP", "Servlets", "MySQL", "MongoDB", "WebSockets"],
    accent: "from-primary/30 to-accent/20",
    github: "https://github.com/yogesh-naik2003/Real-Time-Online-Voting-System",
  },
  {
    title: "Smart Water Management System",
    category: "Java & Systems" as const,
    desc: "IoT and data-driven water management platform for monitoring water usage, detecting leaks, tracking tank levels, and optimizing distribution efficiency.",
    tags: ["IoT", "Sensors", "Analytics", "Web Dashboard", "Automation"],
    accent: "from-accent/30 to-primary/20",
    github: "https://github.com/yogesh-naik2003",
  },
  {
    title: "FarmLog AI",
    category: "AI / ML" as const,
    desc: "Web-based farm management system empowering modern farmers with data-driven insights to track, manage, and analyze farm resources and financial transactions.",
    tags: ["HTML", "AgriTech", "Analytics", "Web App"],
    accent: "from-accent/30 to-primary/20",
    github: "https://github.com/yogesh-naik2003/Farming-management-system",
  },
  {
    title: "Library Management System",
    category: "Full-Stack" as const,
    desc: "Full-stack library resource management system for adding, updating, and deleting books and members, tracking book issues and returns, and viewing availability.",
    tags: ["HTML", "CSS", "JavaScript", "Python"],
    accent: "from-primary/30 to-accent/20",
    github: "https://github.com/yogesh-naik2003/Library-Management-System",
  },
  {
    title: "Python Snake Game",
    category: "Java & Systems" as const,
    desc: "Classic Snake game implementation in Python and Jupyter Notebook featuring score tracking, increasing difficulty, and smooth controls.",
    tags: ["Python", "Jupyter Notebook", "Game Dev"],
    accent: "from-primary/30 to-accent/20",
    github: "https://github.com/yogesh-naik2003/Python-snake-game-",
  },
  {
    title: "Stellar Stories",
    category: "Full-Stack" as const,
    desc: "NASA Space Apps 2025 Global Nominee project that turns space weather concepts into an interactive storytelling website with cinematic chapters on auroras, CMEs, and tech impacts.",
    tags: ["HTML5", "CSS3", "JavaScript", "NASA Space Apps", "Storytelling"],
    accent: "from-accent/30 to-primary/20",
    github: "https://github.com/yogesh-naik2003/Stellar-Stories-Space-Weather-Through-the-Eyes-of-Earthlings",
  },
];

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const filtered = activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-mono text-accent mb-3">// technical projects</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Featured <span className="text-gradient">projects</span>
            </h2>
          </div>
          <a
            href="https://github.com/yogesh-naik2003"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-mono"
          >
            view github archive <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="flex flex-wrap gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono transition-all ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-glow"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((p, i) => (
            <article
              key={i}
              className="group relative p-8 rounded-2xl glass bg-card-gradient overflow-hidden hover:-translate-y-2 hover:shadow-glow transition-all duration-500 border border-border/50"
            >
              <div className={`absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gradient-to-br ${p.accent} blur-3xl opacity-60 group-hover:opacity-100 transition-opacity`} />
              <div className="relative flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{p.title}</h3>
                    <div className="flex gap-2.5">
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-lg glass flex items-center justify-center hover:text-primary hover:scale-115 transition-all"
                        title="View on GitHub"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      {p.demo && (
                        <a
                          href={p.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 rounded-lg glass flex items-center justify-center hover:text-primary hover:scale-115 transition-all"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-6 text-sm leading-relaxed">{p.desc}</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border/20">
                  {p.tags.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-lg text-xs font-mono bg-secondary/80 border border-border/60 text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
