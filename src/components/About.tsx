import { Code2, Rocket, Sparkles } from "lucide-react";

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "60+", label: "Projects Delivered" },
  { value: "30+", label: "Happy Clients" },
  { value: "12", label: "Open Source" },
];

const features = [
  { icon: Code2, title: "Clean Code", desc: "Maintainable, type-safe architectures from the ground up." },
  { icon: Rocket, title: "Performance", desc: "Lightning-fast apps optimized for Core Web Vitals." },
  { icon: Sparkles, title: "Polished UX", desc: "Delightful micro-interactions and pixel-perfect design." },
];

export const About = () => {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-mono text-accent mb-3">// about me</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Building products people <span className="text-gradient">love to use</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            I'm a full stack developer with a deep love for crafting end-to-end web experiences — from designing scalable APIs to shipping interfaces that feel alive.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {features.map((f, i) => (
            <div
              key={i}
              className="group p-8 rounded-2xl glass bg-card-gradient hover:shadow-glow hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <f.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-8 rounded-2xl glass bg-card-gradient">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
