import { ArrowRight, Github, Linkedin, Mail, GraduationCap, FileText } from "lucide-react";
import { Scene3D } from "./Scene3D";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-hero pt-20">
      <div className="container grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-accent animate-glow-pulse flex-shrink-0" />
            <span className="flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-accent" />
              B.Tech CSE Undergraduate · Final Year
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.05] mb-6">
            Hi, I'm <span className="text-gradient">Yogesh Naik</span>
            <br />
            Full-Stack Developer
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg mb-8">
            I craft high-performance web applications, explore 3D web systems, and design scalable architectures using modern cloud solutions.
          </p>
          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-primary-foreground bg-gradient-to-r from-primary to-accent shadow-glow hover:scale-105 transition-transform"
            >
              Explore Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium glass hover:bg-card/60 transition-colors"
            >
              <FileText className="w-4 h-4 text-accent" />
              View Resume
            </a>
          </div>
          <div className="flex items-center gap-5">
            {[
              { icon: Github, href: "https://github.com", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
              { icon: Mail, href: "#contact", label: "Email" },
            ].map(({ icon: Icon, href, label }, i) => (
              <a
                key={i}
                href={href}
                target={href.startsWith("#") ? undefined : "_blank"}
                rel="noopener noreferrer"
                title={label}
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
