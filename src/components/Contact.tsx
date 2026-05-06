import { ArrowRight, Mail } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-hero pointer-events-none" />
      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center p-12 md:p-16 rounded-3xl glass bg-card-gradient shadow-glow">
          <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent items-center justify-center mb-6 animate-float">
            <Mail className="w-7 h-7 text-primary-foreground" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Let's build something <span className="text-gradient">extraordinary</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Have a project in mind, or just want to say hi? My inbox is always open.
          </p>
          <a
            href="mailto:hello@alexcarter.dev"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-primary-foreground bg-gradient-to-r from-primary to-accent shadow-glow hover:scale-105 transition-transform"
          >
            hello@alexcarter.dev
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        <footer className="mt-16 pt-8 border-t border-border/50 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© 2026 Alex Carter. Crafted with React & Three.js.</p>
          <p className="font-mono">{"<built with love />"}</p>
        </footer>
      </div>
    </section>
  );
};
