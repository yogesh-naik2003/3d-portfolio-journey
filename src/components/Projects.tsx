import { ArrowUpRight, Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Hackathon GitWorkflow",
    desc: "Full-stack hackathon operations platform that automates team registration, GitHub repository provisioning, collaborator invites, email notifications, and admin tracking dashboards.",
    tags: ["Node.js", "Express", "MongoDB", "GitHub API", "BullMQ", "Docker"],
    accent: "from-primary/30 to-accent/20",
    github: "https://github.com/yogesh-naik2003/HackathonGitworkflow",
    demo: "https://yogesh-naik2003.github.io/HackathonGitworkflow/"
  },
  {
    title: "DevBurn AI Platform",
    desc: "AI developer burnout prediction platform with a React dashboard, Flask REST API, JWT auth, retraining endpoints, model diagnostics, and regression model comparison.",
    tags: ["React", "Flask", "Python", "XGBoost", "JWT", "Docker"],
    accent: "from-accent/30 to-primary/20",
    github: "https://github.com/yogesh-naik2003/DevBurn-AI-Platform",
    demo: "https://github.com/yogesh-naik2003/DevBurn-AI-Platform"
  },
  {
    title: "AI Legal Aid Ecosystem",
    desc: "Legal assistance platform connecting clients and lawyers with authentication, profile management, direct messaging, case tracking, legal resources, and an AI assistant flow.",
    tags: ["Flask", "MySQL", "Tailwind CSS", "JavaScript", "Three.js"],
    accent: "from-primary/30 to-accent/20",
    github: "https://github.com/yogesh-naik2003/AI-Legal-Aid-Ecosystem",
    demo: "https://github.com/yogesh-naik2003/AI-Legal-Aid-Ecosystem"
  },
  {
    title: "Real-Time Online Voting System",
    desc: "Secure Java election platform with voter registration, admin approval, one-vote enforcement, live results, audit logs, grievance handling, and report exports.",
    tags: ["Java", "JSP", "Servlets", "MySQL", "MongoDB", "WebSockets"],
    accent: "from-accent/30 to-primary/20",
    github: "https://github.com/yogesh-naik2003/Real-Time-Online-Voting-System",
    demo: "https://github.com/yogesh-naik2003/Real-Time-Online-Voting-System"
  },
  {
    title: "Stellar Stories",
    desc: "NASA Space Apps 2025 Global Nominee project that turns space weather concepts into an interactive storytelling website with cinematic chapters on auroras, CMEs, and tech impacts.",
    tags: ["HTML5", "CSS3", "JavaScript", "NASA Space Apps", "Storytelling"],
    accent: "from-primary/30 to-accent/20",
    github: "https://github.com/yogesh-naik2003/Stellar-Stories-Space-Weather-Through-the-Eyes-of-Earthlings",
    demo: "https://github.com/yogesh-naik2003/Stellar-Stories-Space-Weather-Through-the-Eyes-of-Earthlings"
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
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

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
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
                        title="View Source Code"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <a
                        href={p.demo}
                        className="w-9 h-9 rounded-lg glass flex items-center justify-center hover:text-primary hover:scale-115 transition-all"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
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
