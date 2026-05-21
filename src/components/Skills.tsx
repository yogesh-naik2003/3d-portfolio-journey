const groups = [
  {
    title: "Programming Languages",
    color: "from-primary to-accent",
    items: ["Java", "Python", "TypeScript", "JavaScript", "SQL"],
  },
  {
    title: "Frontend & Graphics",
    color: "from-accent to-primary",
    items: ["React", "Next.js", "Three.js (R3F)", "Framer Motion", "Tailwind CSS", "HTML5 & CSS3"],
  },
  {
    title: "Backend, Cloud & Deployment",
    color: "from-primary to-accent",
    items: ["Node.js", "Express.js", "Spring Boot", "PostgreSQL", "MongoDB", "Docker", "AWS (EC2, S3, Lambda)", "GitHub Actions", "Vercel & Netlify", "CI/CD Pipelines"],
  },
  {
    title: "CS Fundamentals & Core",
    color: "from-accent to-primary",
    items: ["Data Structures & Algorithms", "Object-Oriented Programming (OOPs)", "Database Management Systems (DBMS)", "Operating Systems (OS)", "Computer Networks", "System Design"],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-hero opacity-50 pointer-events-none" />
      <div className="container relative">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-mono text-accent mb-3">// technical toolkit</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Skills & <span className="text-gradient">expertise</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {groups.map((g, i) => (
            <div
              key={i}
              className="p-8 rounded-2xl glass bg-card-gradient hover:shadow-accent-glow transition-all duration-500 border border-border/50"
            >
              <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${g.color} bg-clip-text text-transparent`}>
                {g.title}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="px-3.5 py-2 rounded-xl text-sm bg-secondary/60 border border-border hover:border-primary/50 hover:text-primary hover:scale-[1.03] transition-all cursor-default font-medium text-muted-foreground"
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
