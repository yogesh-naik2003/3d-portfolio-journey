import { Trophy, Globe, Users, Code2, Cloud, Sparkles, GraduationCap, GitBranch } from "lucide-react";

const achievements = [
  {
    title: "Global Nominee – NASA Space Apps Challenge",
    subtitle: "NASA Space Apps Challenge",
    icon: Globe,
    desc: "Recognized as a Global Nominee at the NASA Space Apps Challenge for building Stellar Stories, an interactive space weather storytelling experience.",
    badge: "Global Nominee",
  },
  {
    title: "1st Place – Sparkathon 2026 Project Expo",
    subtitle: "RR Institute of Technology",
    icon: Trophy,
    desc: "Secured 1st Place in the Sparkathon 2026 Project Expo at RR Institute of Technology for engineering an impactful, full-stack technical solution.",
    badge: "1st Place",
  },
  {
    title: "Collaborative Technical & Hackathon Development",
    subtitle: "Hackathons & Team Engineering",
    icon: Users,
    desc: "Participated in collaborative technical projects and hackathon-based software development activities, shipping end-to-end products under tight timelines.",
    badge: "Collaborator",
  },
];

const certifications = [
  {
    title: "Full Stack Web Development",
    issuer: "Apna College",
    icon: Code2,
    badge: "Certified",
  },
  {
    title: "Data Structures and Algorithms in Java",
    issuer: "Apna College / Udemy",
    icon: GraduationCap,
    badge: "Certified",
  },
  {
    title: "Cloud Computing",
    issuer: "IBM",
    icon: Cloud,
    badge: "Certified",
  },
  {
    title: "Generative AI Workshop",
    issuer: "Accurate Info Solutions",
    icon: Sparkles,
    badge: "Workshop",
  },
  {
    title: "End-to-End DevOps: Code, Build, Test and Deploy",
    issuer: "Smagj Enterprises",
    icon: GitBranch,
    badge: "3-Day Program",
  },
];

export const Achievements = () => {
  return (
    <section id="achievements" className="relative py-24 md:py-32">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-mono text-accent mb-3">// honors & hackathons</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Key <span className="text-gradient">achievements</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {achievements.map((ach, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-2xl glass bg-card-gradient hover:shadow-glow hover:-translate-y-1 transition-all duration-300 border border-border/50 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ach.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-primary/25 border border-primary/40 text-primary">
                    {ach.badge}
                  </span>
                </div>

                <p className="text-xs font-mono text-accent mb-1">{ach.subtitle}</p>
                <h3 className="text-xl font-bold mb-3">{ach.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {ach.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mb-12">
          <p className="text-sm font-mono text-accent mb-3">// credentials</p>
          <h3 className="text-3xl md:text-4xl font-bold">
            <span className="text-gradient">Certifications</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="group p-6 rounded-2xl glass bg-card-gradient hover:shadow-glow hover:-translate-y-1 transition-all duration-300 border border-border/50 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                  <cert.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-xs font-mono text-accent mb-1">{cert.issuer}</p>
                  <h4 className="text-lg font-bold">{cert.title}</h4>
                </div>
              </div>
              <span className="px-3 py-1 shrink-0 rounded-full text-xs font-mono font-medium bg-primary/25 border border-primary/40 text-primary">
                {cert.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
