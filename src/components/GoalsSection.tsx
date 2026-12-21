import { Lightbulb, Rocket, Briefcase, ArrowRight, Sparkles } from "lucide-react";
import Reveal from "./Reveal";

const GoalsSection = () => (
  <section id="goals" className="py-24 px-6">
    <div className="max-w-5xl mx-auto">
      <Reveal className="text-center mb-12">
        <span className="section-badge">
          <Sparkles className="w-3.5 h-3.5" /> What's Next
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gradient">
          Currently Learning & Future Goals
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Reveal delay={60}>
          <div className="section-card hover-glow h-full">
            <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center mb-4">
              <Lightbulb className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-bold text-foreground text-xl mb-3">Currently Learning</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Deepening expertise in agentic AI systems, production RAG pipelines, Claude API tool-use workflows, scalable FastAPI + Next.js architectures, and automated CI/CD & cloud deployment practices.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Agentic AI", "Claude API", "Advanced RAG", "CI/CD", "Cloud Deployment"].map((t) => (
                <span key={t} className="skill-tag text-xs py-1 px-2.5">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="section-card hover-glow h-full">
            <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center mb-4">
              <Rocket className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-bold text-foreground text-xl mb-3">Future Goals</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Building production-grade AI-powered SaaS products, contributing to open-source AI tooling, and collaborating with high-impact engineering teams to ship reliable software at scale.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Production AI Apps", "Open Source", "System Design", "Full-Stack Scale"].map((t) => (
                <span key={t} className="skill-tag text-xs py-1 px-2.5">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Prominent Open to Work Banner */}
      <Reveal delay={200}>
        <div className="section-card border-emerald-500/35 bg-gradient-to-r from-emerald-500/10 via-card/90 to-accent/10 hover-glow flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center shrink-0">
              <Briefcase className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                </span>
                <h3 className="font-bold text-foreground text-lg sm:text-xl">
                  Open to Work & Opportunities
                </h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xl">
                Actively seeking <span className="text-foreground font-medium">Software Engineering, Full-Stack Developer, and AI/GenAI Internships or Full-Time Roles</span> (B.Tech 2027). Ready to contribute, learn fast, and build meaningful products.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium bg-emerald-500 text-background hover:bg-emerald-400 transition shrink-0 shadow-lg shadow-emerald-500/20"
          >
            Let's Connect <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);

export default GoalsSection;
