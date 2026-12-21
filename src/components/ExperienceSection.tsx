import Reveal from "./Reveal";

const experiences = [
  {
    period: "May – Jun 2026",
    role: "AI Research & Full-Stack Intern",
    org: "ICMR – National Institute of Nutrition (NIN)",
    location: "Hyderabad, India",
    summary:
      "Developed and enhanced NutriVikas, an AI-driven nutrition platform for food recognition, dietary assessment, nutrition monitoring, and personalized health tracking. Integrated research-backed ICMR–NIN nutritional guidelines to improve accuracy and evidence-based recommendations.",
    stack: "Full-Stack · AI Research · Food Recognition · NutriVikas",
  },
  {
    period: "Jun 2025",
    role: "Web Development Intern",
    org: "Bharat Heavy Electricals Limited (BHEL), RC Puram",
    location: "Hyderabad, India",
    summary:
      "Built a full-stack Apprentice Application Portal during a one-month internship. Implemented secure authentication, dual-level HR role-based access control, document uploads, edit/print workflows, and password management.",
    stack: "Full-Stack · Authentication · RBAC · Web Portal",
  },
];

const ExperienceSection = () => (
  <section id="experience" className="section-rule py-16 sm:py-20 md:py-24">
    <div className="container-editorial">
      <Reveal className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8 sm:mb-12">
        <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">
          Experience
        </h2>
        <span className="section-label">2 Internships</span>
      </Reveal>

      <div className="divide-y divide-border/70 border-t border-b border-border/70">
        {experiences.map((exp, idx) => (
          <Reveal key={exp.role} delay={idx * 60}>
            <div className="py-6 sm:py-8 grid md:grid-cols-[160px_1fr] lg:grid-cols-[180px_1fr] gap-2.5 md:gap-8 lg:gap-10">
              <div className="font-mono text-xs text-muted-foreground md:pt-1 flex md:block items-center gap-2">
                <p>{exp.period}</p>
                <p className="md:mt-1 opacity-75">
                  <span className="md:hidden">· </span>
                  {exp.location}
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-medium text-foreground">
                  {exp.role}
                </h3>
                <p className="text-sm text-muted-foreground mt-0.5 mb-3">
                  {exp.org}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl mb-3">
                  {exp.summary}
                </p>
                <p className="font-mono text-[11px] text-muted-foreground/80">
                  {exp.stack}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
