const groups = [
  {
    title: "Frontend",
    color: "from-primary to-accent",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Three.js", "Framer Motion"],
  },
  {
    title: "Backend",
    color: "from-accent to-primary",
    items: ["Node.js", "Express", "GraphQL", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    title: "DevOps & Tools",
    color: "from-primary to-accent",
    items: ["Docker", "AWS", "Vercel", "GitHub Actions", "Supabase", "Stripe"],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-hero opacity-50 pointer-events-none" />
      <div className="container relative">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-mono text-accent mb-3">// my stack</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Tools I use to <span className="text-gradient">ship fast</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {groups.map((g, i) => (
            <div
              key={i}
              className="p-8 rounded-2xl glass bg-card-gradient hover:shadow-accent-glow transition-all duration-500"
            >
              <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${g.color} bg-clip-text text-transparent`}>
                {g.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-lg text-sm bg-secondary/60 border border-border hover:border-primary/50 hover:text-primary transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
