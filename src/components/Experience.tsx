import { Briefcase, Calendar, ArrowUpRight, GraduationCap } from "lucide-react";

const items = [
  {
    role: "Full Stack Java Development Intern",
    company: "Infosys Springboard",
    period: "2026",
    type: "Internship",
    description: [
      "Completed an intensive Full Stack Java Development internship program through Infosys Springboard.",
      "Built end-to-end Java web applications using Core Java, JSP, Servlets, and RESTful backend services.",
      "Designed and integrated relational and NoSQL database schemas (MySQL & MongoDB) with secure authentication and CRUD workflows.",
      "Collaborated on responsive frontend interfaces and real-time features following clean software engineering practices."
    ],
    skills: ["Java", "JSP & Servlets", "Spring Boot", "MySQL", "MongoDB", "REST APIs", "Full-Stack Dev"]
  },
  {
    role: "AI & Machine Learning Project Experience",
    company: "NeuroAssist / Independent Research",
    period: "2026",
    type: "AI / ML",
    description: [
      "Developed AI/ML-based solutions involving computer vision and deep learning.",
      "Worked on NeuroAssist, an AI-powered ASD screening project using facial images and videos.",
      "Conducted data preprocessing, model training, and performance evaluation.",
      "Explored multimodal deep learning approaches for intelligent screening and analysis."
    ],
    skills: ["Python", "TensorFlow", "PyTorch", "OpenCV", "NumPy", "Pandas"]
  },
  {
    role: "Tech Leader (Advaya 2.0)",
    company: "National Level Hackathon",
    period: "April 2026",
    type: "Leadership",
    description: [
      "Orchestrated the entire technical evaluation infrastructure and repository settings for the national-level hackathon.",
      "Built 'Hackathon GitWorkflow' using Node.js, Express, and GitHub REST API to automate repo creation and team invitations.",
      "Developed a custom webhook server that dynamically monitors pull requests, auto-accepts valid merges, and computes scores.",
      "Implemented a real-time MongoDB-backed leaderboard to display transparent live coding participant scores and rankings."
    ],
    skills: ["Node.js", "GitHub REST API", "Webhooks", "MongoDB", "Git Automation", "Technical Infrastructure"]
  },
  {
    role: "NASA Space Apps Global Nominee",
    company: "NASA International Space Apps Challenge",
    period: "2025",
    type: "Projects & Dev",
    description: [
      "Selected as a NASA Space Apps Challenge 2025 Global Nominee for 'Stellar Stories: Space Weather Through the Eyes of Earthlings,' an interactive educational project focused on space weather awareness.",
      "Built cinematic story chapters covering auroras, coronal mass ejections, and technology disruptions, translating complex NASA science concepts into an accessible web experience.",
      "Created a responsive storytelling interface with multimedia content to make space weather effects easier for students and general audiences to understand."
    ],
    skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "NASA Space Apps", "Science Communication"]
  },
  {
    role: "Hackathon Lead & Developer",
    company: "Independent / Dev Community",
    period: "Oct 2024 - Present",
    type: "Hackathons",
    description: [
      "Led a 6-member engineering team to design and build 'ResqueAI', securing 1st place in the National Smart India Hackathon.",
      "Developed high-performance serverless backend architectures using AWS Lambda, Node.js, and Express.",
      "Engineered responsive, highly visual 3D interactive user flows using React, Three.js, and Framer Motion.",
      "Configured automated deployment workflows and GitHub Actions CI/CD to streamline team delivery."
    ],
    skills: ["React", "Three.js", "Node.js", "AWS Lambda", "TypeScript", "GitHub Actions"]
  },
  {
    role: "Technical Leader",
    company: "University Coding Club",
    period: "July 2024 - Present",
    type: "Leadership",
    description: [
      "Leading the core development team to design, build, and maintain digital products and event registration sites.",
      "Mentored 150+ students in full-stack web development, running hands-on sessions in Git workflows and database structures.",
      "Organized national 36-hour coding marathons and internal competitive coding contests with high-quality challenges."
    ],
    skills: ["Full-Stack Dev", "Git & GitHub", "Technical Mentorship", "Team Leadership", "Project Management"]
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="relative py-24 md:py-32 overflow-hidden">
      <div className="container relative">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-mono text-accent mb-3">// professional path</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Experience & <span className="text-gradient">leadership</span>
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto pl-6 md:pl-0">
          {/* Vertical line for the timeline */}
          <div className="absolute left-[9px] md:left-1/2 top-0 bottom-0 w-0.5 bg-border/80 -translate-x-[0.25px]" />

          <div className="space-y-16">
            {items.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline bullet */}
                  <div className="absolute left-[-16px] md:left-1/2 md:-translate-x-1/2 w-9 h-9 rounded-full bg-background border border-primary/50 flex items-center justify-center shadow-accent-glow z-10">
                    <Briefcase className="w-4 h-4 text-primary" />
                  </div>

                  {/* Content card */}
                  <div className={`w-full md:w-[calc(50%-2rem)] ${isEven ? "md:pl-8" : "md:pr-8"}`}>
                    <div className="p-8 rounded-2xl glass bg-card-gradient hover:shadow-glow transition-all duration-300 border border-border/50">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                        <div>
                          <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-accent/25 text-accent mb-2">
                            {item.type}
                          </span>
                          <h3 className="text-xl font-bold">{item.role}</h3>
                          <p className="text-muted-foreground text-sm font-semibold">{item.company}</p>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary/40 px-3 py-1 rounded-lg">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{item.period}</span>
                        </div>
                      </div>

                      <ul className="space-y-2 text-sm text-muted-foreground mb-6 list-disc list-inside pl-1 leading-relaxed">
                        {item.description.map((desc, dIdx) => (
                          <li key={dIdx} className="marker:text-accent pl-1">
                            <span className="text-muted-foreground">{desc}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/30">
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded-md text-xs font-mono bg-secondary/80 text-muted-foreground border border-border"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
