import { ArrowRight, Mail, Github, Linkedin, ArrowUp, Terminal } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-hero pointer-events-none" />
      <div className="container relative">
        {/* Main CTA Box */}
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
            href="mailto:ynaik8187@gmail.com"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-primary-foreground bg-gradient-to-r from-primary to-accent shadow-glow hover:scale-105 transition-transform"
          >
            ynaik8187@gmail.com
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Premium Multi-column Footer */}
        <footer className="mt-28 pt-16 border-t border-border/40 w-full text-left">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            {/* Column 1: Brand Pitch */}
            <div className="md:col-span-2 space-y-4">
              <a href="#home" className="text-2xl font-bold text-gradient">{"<YogeshNaik />"}</a>
              <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
                Computer Science & Engineering undergraduate focusing on full-stack web scaling, cloud computing, and interactive 3D interfaces.
              </p>
              {/* Placement Ready Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-secondary/80 text-accent border border-border">
                <Terminal className="w-3.5 h-3.5" />
                <span>Class of 2027 · CSE Undergrad</span>
              </div>
            </div>

            {/* Column 2: Navigation Links */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Navigation</h4>
              <ul className="space-y-2.5 text-sm">
                {[
                  { href: "#home", label: "Home" },
                  { href: "#about", label: "About" },
                  { href: "#experience", label: "Experience" },
                  { href: "#projects", label: "Projects" },
                  { href: "#achievements", label: "Achievements" },
                ].map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-muted-foreground hover:text-primary hover:translate-x-1 inline-block transition-all">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Connect & Socials */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Connect</h4>
              <div className="flex gap-3">
                {[
                  { icon: Github, href: "https://github.com/yogesh-naik2003", label: "GitHub" },
                  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                  { icon: Mail, href: "mailto:ynaik8187@gmail.com", label: "Email" },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target={social.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    title={social.label}
                    className="w-10 h-10 rounded-xl glass bg-secondary/30 flex items-center justify-center text-muted-foreground hover:text-primary hover:scale-110 hover:shadow-accent-glow transition-all"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed pt-2">
                Always open for technical collaboration, SDE roles, and open-source opportunities.
              </p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-border/20 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>© 2027 Yogesh Naik. All rights reserved.</p>
            
            {/* Scroll back to top */}
            <a
              href="#home"
              className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary/50 border border-border hover:border-primary/50 text-muted-foreground hover:text-primary transition-all"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
};
