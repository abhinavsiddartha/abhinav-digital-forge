import { Target, Sparkles, Layers, Cpu } from "lucide-react";
import Reveal from "./Reveal";

const highlights = [
  {
    icon: Cpu,
    title: "AI & Generative AI",
    desc: "Building LLM, RAG, and prompt-engineered workflows powered by Groq, Claude API, and modern AI pipelines.",
  },
  {
    icon: Layers,
    title: "Full-Stack Engineering",
    desc: "End-to-end applications across React, Next.js, FastAPI, Node.js, PostgreSQL, SQLite, and Firebase.",
  },
  {
    icon: Sparkles,
    title: "Real-World Impact",
    desc: "Proven delivery through internships at ICMR–NIN (NutriVikas) and BHEL, plus national showcases.",
  },
];

const AboutSection = () => (
  <section id="about" className="py-24 px-6">
    <div className="max-w-5xl mx-auto">
      <Reveal className="text-center mb-12">
        <span className="section-badge">
          <Target className="w-3.5 h-3.5" /> Who I Am
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gradient">About Me</h2>
      </Reveal>

      <Reveal delay={80}>
        <div className="section-card hover-glow text-center mb-8">
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
            Motivated Computer Science Engineering student (Class of 2027) specializing in{" "}
            <span className="text-foreground font-medium">Full-Stack Development</span> and{" "}
            <span className="text-foreground font-medium">AI-driven systems</span>. I enjoy turning
            complex operational and healthcare problems into intuitive, production-ready digital
            products—from AI operations dashboards to research-backed nutrition intelligence.
          </p>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-5">
        {highlights.map((item, idx) => (
          <Reveal key={item.title} delay={120 + idx * 80}>
            <div className="section-card hover-glow h-full">
              <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
