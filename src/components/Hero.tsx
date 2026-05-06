import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Scene3D } from "./Scene3D";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-hero pt-20">
      <div className="container grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-accent animate-glow-pulse" />
            Available for new projects
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.05] mb-6">
            Hi, I'm <span className="text-gradient">Alex Carter</span>
            <br />
            Full Stack
            <br />
            Web Developer
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg mb-8">
            I craft immersive digital experiences with modern web technologies — turning ideas into pixel-perfect, performant products.
          </p>
          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-primary-foreground bg-gradient-to-r from-primary to-accent shadow-glow hover:scale-105 transition-transform"
            >
              View Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium glass hover:bg-card/60 transition-colors"
            >
              Let's talk
            </a>
          </div>
          <div className="flex items-center gap-5">
            {[
              { icon: Github, href: "#" },
              { icon: Linkedin, href: "#" },
              { icon: Mail, href: "#contact" },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:scale-110 transition-all"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="relative h-[500px] lg:h-[600px]">
          <Scene3D />
        </div>
      </div>
    </section>
  );
};
