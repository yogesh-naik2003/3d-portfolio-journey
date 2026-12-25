import { BookOpen, Award, Code2, GraduationCap, ShieldCheck } from "lucide-react";

const stats = [
  { category: "ACADEMIC PERFORMANCE", value: "8.80", label: "B.Tech CGPA" },
  { category: "PROJECT EXPERIENCE", value: "4+", label: "Capstone Projects" },
  { category: "ACHIEVEMENT", value: "1st", label: "Hackathon Project Expo Winner" },
];

const features = [
  {
    icon: Code2,
    title: "Software Engineering",
    desc: "Rigorous focus on clean code, design patterns, and robust software architectures.",
  },
  {
    icon: ShieldCheck,
    title: "Problem Solving",
    desc: "Strong foundations in Data Structures and Algorithms with active competitive programming.",
  },
  {
    icon: BookOpen,
    title: "Computer Science Core",
    desc: "Deep theoretical & practical knowledge of OS, DBMS, Computer Networks, and System Design.",
  },
];

export const About = () => {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-mono text-accent mb-3">// education & profile</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Engineering innovative digital solutions with <span className="text-gradient">strong technical foundations</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            I’m a Computer Science & Engineering undergraduate passionate about full-stack development, problem-solving, and intelligent software systems. I combine strong computer science fundamentals with hands-on engineering to build scalable, responsive, and user-centric applications. From designing robust backend architectures to crafting engaging frontend experiences, I enjoy turning complex ideas into practical digital solutions while continuously exploring emerging technologies and refining my skills.
          </p>
        </div>

        {/* Feature Grid */}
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

        {/* Student Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 p-8 rounded-2xl glass bg-card-gradient mb-16">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-[11px] font-mono uppercase tracking-wider text-accent mb-2">{s.category}</div>
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Education & Core Subjects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Education Card */}
          <div className="p-8 rounded-2xl glass bg-card-gradient border border-border/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-primary">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">Formal Education</h3>
            </div>
            <div className="space-y-6">
              <div className="border-l-2 border-primary/30 pl-4 py-1">
                <span className="text-xs font-mono text-accent">2023 - 2027 (Expected)</span>
                <h4 className="text-lg font-bold mt-1">Bachelor of Technology (B.Tech)</h4>
                <p className="text-sm text-muted-foreground">Computer Science & Engineering</p>
                <p className="text-xs text-muted-foreground mt-1">BGS College of Engineering and Technology / VTU</p>
                <div className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/20 text-primary">
                  CGPA: 8.80 / 10
                </div>
              </div>
              <div className="border-l-2 border-border pl-4 py-1">
                <span className="text-xs font-mono text-muted-foreground">Class XII (Senior Secondary)</span>
                <h4 className="text-base font-semibold mt-1">Karnataka State Board (KSEEB)</h4>
                <p className="text-sm text-muted-foreground">Science & Mathematics (PCMB)</p>
                <p className="text-xs text-muted-foreground">Percentage: 90.0%</p>
              </div>
            </div>
          </div>

          {/* Core Subjects Card */}
          <div className="p-8 rounded-2xl glass bg-card-gradient border border-border/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-accent/10 border border-accent/20 text-accent">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">Academic Focus & Coursework</h3>
            </div>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              My engineering curriculum centers on standard computer science principles crucial for writing robust and optimized code:
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: "Data Structures & Algos", desc: "Linked Lists, Trees, Graphs, Dynamic Programming" },
                { title: "Operating Systems", desc: "Memory Mgmt, CPU Scheduling, Concurrency" },
                { title: "Database Systems", desc: "SQL, Normalization, Transactions, NoSQL" },
                { title: "Computer Networks", desc: "TCP/IP, Socket Programming, HTTP protocols" },
                { title: "System Design", desc: "Monolith vs Microservices, Caching, Scaling" },
                { title: "OOP Concepts", desc: "Inheritance, Polymorphism, Abstraction" },
              ].map((sub, i) => (
                <div key={i} className="p-3 rounded-xl bg-secondary/30 border border-border/30">
                  <h4 className="text-sm font-semibold text-foreground">{sub.title}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">{sub.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
