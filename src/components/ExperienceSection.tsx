import { Briefcase, Calendar, Building2 } from "lucide-react";
import Reveal from "./Reveal";

const experiences = [
  {
    period: "May 2026 – Jun 2026",
    role: "AI Research and Full-Stack Intern",
    organization: "Indian Council of Medical Research (ICMR) – National Institute of Nutrition (NIN)",
    summary:
      "Developed and enhanced NutriVikas, an AI-driven nutrition platform in collaboration with ICMR–NIN, implementing intelligent features for food recognition, dietary assessment, nutrition monitoring, and personalized health tracking.",
    highlight:
      "Integrated research-backed nutritional guidelines and domain expertise from ICMR–NIN to improve the platform's accuracy, reliability, and evidence-based health recommendations.",
    tags: ["NutriVikas", "AI Research", "Full-Stack", "Food Recognition", "Health Tech"],
  },
  {
    period: "June 2025",
    role: "Web Development Intern",
    organization: "Bharat Heavy Electricals Limited (BHEL), RC Puram",
    summary:
      "Built a full-stack Apprentice Application Portal for BHEL, RC Puram during a one-month internship to streamline applicant submissions and HR evaluation workflows.",
    highlight:
      "Implemented secure authentication, role-based access controls for dual HR review levels, and features including document uploads, edit, print, and password management functionalities.",
    tags: ["Full-Stack", "Role-Based Access", "Authentication", "Document Uploads", "Web Portal"],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="py-24 px-6">
    <div className="max-w-5xl mx-auto">
      <Reveal className="text-center mb-12">
        <span className="section-badge">
          <Briefcase className="w-3.5 h-3.5" /> Industry & Research
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gradient">Experience</h2>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-6">
        {experiences.map((exp, idx) => (
          <Reveal key={exp.role} delay={idx * 100}>
            <div className="section-card hover-glow h-full flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 text-accent text-xs font-mono px-3 py-1 rounded-full bg-accent/10 border border-accent/25">
                  <Calendar className="w-3 h-3" /> {exp.period}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                  Internship
                </span>
              </div>

              <h3 className="font-bold text-foreground text-xl mb-1.5">{exp.role}</h3>

              <p className="inline-flex items-start gap-2 text-primary/90 font-medium text-sm mb-4">
                <Building2 className="w-4 h-4 shrink-0 mt-0.5 text-primary" />
                <span>{exp.organization}</span>
              </p>

              <p className="text-muted-foreground text-sm leading-relaxed mb-3">{exp.summary}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
                {exp.highlight}
              </p>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-border/60">
                {exp.tags.map((tag) => (
                  <span key={tag} className="skill-tag text-xs py-1 px-2.5">
                    {tag}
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

export default ExperienceSection;
