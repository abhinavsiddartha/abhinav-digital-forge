import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

type ProjectFilter = "All" | "AI & Full-Stack" | "Mobile" | "Data & ML";

interface Project {
  title: string;
  tagline: string;
  date?: string;
  desc: string;
  stack: string;
  category: Exclude<ProjectFilter, "All">;
  link?: string;
}

const projects: Project[] = [
  {
    title: "OpsIntel",
    tagline: "AI-Powered Operations Intelligence Platform",
    date: "Oct 2026",
    desc: "Full-stack operations dashboard for business performance analysis. Built FastAPI REST endpoints and a hybrid intelligence engine for anomaly detection, data-driven insights, and context-aware business queries.",
    stack: "Next.js · React · FastAPI · Python · SQLite",
    category: "AI & Full-Stack",
    link: "https://ops-intel-chi.vercel.app/",
  },
  {
    title: "FinAI",
    tagline: "AI Personal Finance Dashboard",
    date: "Mar 2026",
    desc: "Financial analytics platform with secure authentication, transaction tracking, and interactive dashboards. Integrated Groq LLMs to analyze spending habits and generate tailored budgeting recommendations.",
    stack: "React.js · FastAPI · PostgreSQL · Groq AI",
    category: "AI & Full-Stack",
  },
  {
    title: "NutriVision AI",
    tagline: "AI Nutrition Platform (Enhanced as NutriVikas)",
    date: "Sep 2025",
    desc: "Nutrition tracking and conversational AI platform combining food analysis, calorie/macro calculations, and personalized diet workflows. Evolved into NutriVikas during the ICMR–NIN internship.",
    stack: "React.js · Tailwind CSS · Node.js · Express.js · Supabase",
    category: "AI & Full-Stack",
    link: "https://nutri-vision-beryl.vercel.app",
  },
  {
    title: "AttendEase",
    tagline: "Facial Recognition Attendance System",
    date: "May 2025",
    desc: "Automated attendance system using real-time face detection and recognition, paired with a live admin dashboard, attendance indicators, and exportable reports.",
    stack: "React.js · Flask · Python · SQLite · OpenCV",
    category: "Data & ML",
  },
  {
    title: "ReServe",
    tagline: "NGO & Food Redistribution App",
    desc: "Mobile app connecting NGOs with food shelters using Firebase and Google Maps for location-based coordination. Represented at the university under the UNO Global Change initiative.",
    stack: "Flutter · Firebase · Google Maps",
    category: "Mobile",
  },
  {
    title: "DNA/RNA Sequencer",
    tagline: "Bioinformatics Sequence Analyzer",
    desc: "Bioinformatics application analyzing DNA and RNA sequences to surface genetic patterns using machine learning and data analysis workflows.",
    stack: "Python · Machine Learning · Data Analysis · Bioinformatics",
    category: "Data & ML",
  },
];

const filters: ProjectFilter[] = ["All", "AI & Full-Stack", "Mobile", "Data & ML"];

const ProjectsSection = () => {
  const [active, setActive] = useState<ProjectFilter>("All");

  const visible =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section-rule py-16 sm:py-20 md:py-24">
      <div className="container-editorial">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">
              Projects
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Selected engineering work across full-stack systems, applied AI, and mobile.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border/60 sm:border-none pb-2 sm:pb-0">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                className={`text-[13px] pb-1 transition-colors border-b ${
                  active === filter
                    ? "text-foreground border-foreground font-medium"
                    : "text-muted-foreground border-transparent hover:text-foreground"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 border-t border-l border-border/70">
          {visible.map((p, idx) => (
            <Reveal key={p.title} delay={idx * 40} className="border-r border-b border-border/70 min-w-0">
              <article className="group h-full p-5 sm:p-6 lg:p-7 flex flex-col hover:bg-card/60 transition-colors duration-200 min-w-0">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[11px] text-muted-foreground/70 shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-base sm:text-lg font-medium tracking-tight text-foreground break-words">
                        {p.title}
                      </h3>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 sm:pl-6">
                      {p.tagline}
                    </p>
                  </div>

                  {p.link ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground shrink-0 py-0.5 transition-colors"
                    >
                      Live <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    p.date && (
                      <span className="font-mono text-[11px] text-muted-foreground/75 shrink-0 pt-0.5">
                        {p.date}
                      </span>
                    )
                  )}
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mt-3 mb-5 sm:pl-6 flex-1">
                  {p.desc}
                </p>

                <div className="sm:pl-6 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border/50">
                  <p className="font-mono text-[11px] text-muted-foreground/85 leading-relaxed break-words">
                    {p.stack}
                  </p>
                  {p.link && p.date && (
                    <span className="font-mono text-[11px] text-muted-foreground/60 shrink-0">
                      {p.date}
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
