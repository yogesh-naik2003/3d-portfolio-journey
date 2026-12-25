import { useEffect, useState } from "react";
import { ArrowRight, Github, Linkedin, Mail, GraduationCap, FileText, X, Download, ExternalLink } from "lucide-react";

export const Hero = () => {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
    setTilt({ x, y });
  };

  useEffect(() => {
    if (!resumeOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setResumeOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [resumeOpen]);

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
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium glass hover:bg-card/60 transition-colors"
            >
              <FileText className="w-4 h-4 text-accent" />
              View Resume
            </button>
          </div>
          <div className="flex items-center gap-5">
            {[
              { icon: Github, href: "https://github.com/yogesh-naik2003", label: "GitHub" },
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

        <div className="relative flex items-center justify-center py-8 lg:py-0">
          <div
            className="relative flex items-center justify-center transition-transform duration-200 ease-out"
            style={{
              transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          >
            <div className="absolute -inset-6 rounded-3xl bg-gradient-to-tr from-primary/30 via-accent/25 to-primary/30 blur-3xl opacity-80" />
            <div className="relative p-[2px] rounded-3xl bg-gradient-to-br from-primary/80 via-accent/70 to-primary/80 shadow-glow">
              <div className="relative w-64 sm:w-72 lg:w-80 aspect-[4/5] rounded-[22px] overflow-hidden bg-background">
                <img
                  src="/profile.jpg"
                  alt="Yogesh Naik"
                  className="w-full h-full object-cover object-top scale-[1.05]"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 42%, transparent 48%, hsl(var(--background) / 0.85) 100%)",
                  }}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/85 via-background/25 to-transparent" />
              </div>
            </div>

            {/* Floating glass badges */}
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full glass border border-primary/40 shadow-glow absolute -top-4 -right-6 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>NASA Space Apps Nominee</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full glass border border-accent/40 shadow-glow absolute -bottom-4 -left-6 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>Open to Opportunities</span>
            </div>
          </div>
        </div>
      </div>

      {resumeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md p-4"
          onClick={() => setResumeOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl h-[88vh] rounded-2xl glass bg-card border border-border/60 shadow-glow flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-border/50">
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-accent" />
                <span className="font-semibold text-sm">Yogesh Ganapati Naik — Resume</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/resume.pdf"
                  download="Yogesh_Naik_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium glass hover:bg-secondary/60 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium glass hover:bg-secondary/60 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open Tab
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  aria-label="Close resume"
                  className="w-8 h-8 rounded-lg glass flex items-center justify-center hover:text-primary hover:bg-secondary/60 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe
              src="/resume.pdf"
              title="Yogesh Ganapati Naik Resume"
              className="w-full flex-1 bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
};
