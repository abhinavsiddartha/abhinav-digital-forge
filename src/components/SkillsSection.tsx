import { Code2, BrainCircuit, BarChart3, Globe, Database, Wrench, Sparkles } from "lucide-react";
import Reveal from "./Reveal";

const skillCategories = [
  {
    icon: Code2,
    title: "Programming Languages",
    accent: "from-indigo-500/20 to-blue-500/10",
    skills: ["Python", "JavaScript", "Java", "Dart", "Swift"],
  },
  {
    icon: BrainCircuit,
    title: "AI & Generative AI",
    featured: true,
    accent: "from-primary/25 to-accent/15",
    skills: ["Generative AI", "LLMs", "RAG", "Prompt Engineering", "AI APIs & Integration"],
  },
  {
    icon: BarChart3,
    title: "Data & Analytics",
    accent: "from-cyan-500/20 to-blue-500/10",
    skills: ["Pandas", "NumPy", "SQL", "PostgreSQL", "MySQL", "Data Analysis"],
  },
  {
    icon: Globe,
    title: "Web Development",
    accent: "from-violet-500/20 to-indigo-500/10",
    skills: ["React.js", "Node.js", "HTML", "CSS", "REST APIs"],
  },
  {
    icon: Database,
    title: "App Development & Databases",
    accent: "from-emerald-500/20 to-cyan-500/10",
    skills: ["MongoDB", "Firebase", "Firestore", "Git", "GitHub"],
  },
  {
    icon: Wrench,
    title: "Frameworks & Tools",
    accent: "from-sky-500/20 to-indigo-500/10",
    skills: ["Spring Boot", "OpenCV", "SwiftUI", "Flutter", "UI/UX", "CI/CD", "DevOps"],
  },
];

const SkillsSection = () => (
  <section id="skills" className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <Reveal className="text-center mb-12">
        <span className="section-badge">
          <Sparkles className="w-3.5 h-3.5" /> Technical Arsenal
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-3">Skills</h2>
        <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
          Core technologies and AI capabilities aligned with my latest engineering work and resume.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((cat, idx) => (
          <Reveal key={cat.title} delay={idx * 65}>
            <div
              className={`section-card hover-glow h-full group ${
                cat.featured ? "border-primary/45 ring-1 ring-primary/20" : ""
              }`}
            >
              <div
                className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${cat.accent} blur-2xl opacity-70 group-hover:opacity-100 transition-opacity pointer-events-none`}
              />

              <div className="relative flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-muted/60 border border-border flex items-center justify-center group-hover:border-accent/50 transition-colors">
                    <cat.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground text-base leading-tight">
                    {cat.title}
                  </h3>
                </div>

                {cat.featured && (
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30">
                    Focus
                  </span>
                )}
              </div>

              <div className="relative flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <span key={s} className="skill-tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
