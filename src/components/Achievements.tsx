import { Trophy, Award, Code2, ShieldAlert, Cpu } from "lucide-react";

const achievements = [
  {
    title: "Active DSA Solver (200+ Solved)",
    subtitle: "Data Structures & Algorithms",
    icon: Code2,
    desc: "Consistently solving medium-to-hard algorithmic challenges on LeetCode, with a core focus on optimization, graph theory, and dynamic programming.",
    link: "https://leetcode.com",
    badge: "Active"
  },
  {
    title: "1st Place - National Hackathon",
    subtitle: "Smart India Hackathon (SIH)",
    icon: Trophy,
    desc: "Led a 6-member team to win the first prize of ₹1,00,000. Built 'ResqueAI', a real-time disaster response system using React, Node.js, and ML models.",
    link: "#",
    badge: "Winner"
  },
  {
    title: "AWS Certified Practitioner",
    subtitle: "Amazon Web Services",
    icon: Cpu,
    desc: "Validated cloud architecture expertise, covering AWS EC2, S3, RDS, IAM, Lambda, DynamoDB, and cloud security compliance guidelines.",
    link: "#",
    badge: "Certified"
  },
  {
    title: "Academic Excellence Scholarship",
    subtitle: "University Rank 1",
    icon: Award,
    desc: "Awarded a 100% academic tuition fee waiver for ranking in the top 1% of the computer engineering cohort across consecutive semesters.",
    link: "#",
    badge: "Scholar"
  }
];

export const Achievements = () => {
  return (
    <section id="achievements" className="relative py-24 md:py-32">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-mono text-accent mb-3">// honors & algorithms</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Key <span className="text-gradient">achievements</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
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
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {ach.desc}
                </p>
              </div>

              {ach.link !== "#" && (
                <a
                  href={ach.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors font-mono"
                >
                  Verify profile / credentials →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
