import { ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    title: "Nebula Commerce",
    desc: "Headless e-commerce platform with real-time inventory and Stripe checkout.",
    tags: ["Next.js", "Stripe", "Postgres"],
    accent: "from-primary/30 to-accent/20",
  },
  {
    title: "Pulse Analytics",
    desc: "Privacy-first product analytics dashboard with realtime event streaming.",
    tags: ["React", "GraphQL", "Redis"],
    accent: "from-accent/30 to-primary/20",
  },
  {
    title: "Atlas CMS",
    desc: "Block-based headless CMS with collaborative editing and revision history.",
    tags: ["TypeScript", "tRPC", "Supabase"],
    accent: "from-primary/30 to-accent/20",
  },
  {
    title: "Orbit AI",
    desc: "AI workflow builder with drag & drop nodes and serverless execution.",
    tags: ["React Flow", "Node.js", "OpenAI"],
    accent: "from-accent/30 to-primary/20",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <p className="text-sm font-mono text-accent mb-3">// selected work</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Featured <span className="text-gradient">projects</span>
            </h2>
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
            View archive <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <article
              key={i}
              className="group relative p-8 rounded-2xl glass bg-card-gradient overflow-hidden hover:-translate-y-2 hover:shadow-glow transition-all duration-500"
            >
              <div className={`absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gradient-to-br ${p.accent} blur-3xl opacity-60 group-hover:opacity-100 transition-opacity`} />
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold">{p.title}</h3>
                  <div className="flex gap-2">
                    <a href="#" className="w-9 h-9 rounded-lg glass flex items-center justify-center hover:text-primary transition-colors">
                      <Github className="w-4 h-4" />
                    </a>
                    <a href="#" className="w-9 h-9 rounded-lg glass flex items-center justify-center hover:text-primary transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full text-xs font-mono bg-secondary/60 border border-border">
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
