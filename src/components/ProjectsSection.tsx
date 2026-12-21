import { useState } from "react";
import { ExternalLink, FolderGit2, Sparkles, Calendar } from "lucide-react";
import Reveal from "./Reveal";

type ProjectCategory = "All" | "AI & Full-Stack" | "Mobile" | "Data & ML";

interface Project {
  title: string;
  subtitle?: string;
  date?: string;
  desc: string;
  tags: string[];
  category: Exclude<ProjectCategory, "All">;
  link?: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: "OpsIntel",
    subtitle: "AI-Powered Operations Intelligence Platform",
    date: "Oct 2026",
    desc: "Developed a full-stack operations intelligence platform featuring an interactive dashboard for analyzing business performance and operational data. Built RESTful APIs using FastAPI and implemented a hybrid intelligence engine to deliver data-driven insights, identify anomalies, and support context-aware business queries.",
    tags: ["Next.js", "React", "FastAPI", "Python", "SQLite"],
    category: "AI & Full-Stack",
    link: "https://ops-intel-chi.vercel.app/",
    featured: true,
  },
  {
    title: "FinAI",
    subtitle: "AI Personal Finance Dashboard",
    date: "Mar 2026",
    desc: "Developed a full-stack financial analytics platform with secure authentication, transaction tracking, interactive dashboards, and AI-powered financial assistance. Integrated large language models through Groq AI to analyze spending data and generate personalized budgeting recommendations and actionable financial insights.",
    tags: ["React.js", "FastAPI", "PostgreSQL", "Groq AI"],
    category: "AI & Full-Stack",
    featured: true,
  },
  {
    title: "NutriVision AI",
    subtitle: "AI Nutrition & Health Platform (Enhanced as NutriVikas)",
    date: "Sep 2025",
    desc: "Developed an AI-driven nutrition platform integrating food analysis, nutrition calculations, personalized recommendations, nutrition tracking, fitness management, and conversational AI. Further evolved into NutriVikas in collaboration with ICMR–NIN.",
    tags: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "Supabase"],
    category: "AI & Full-Stack",
    link: "https://nutri-vision-beryl.vercel.app",
  },
  {
    title: "AttendEase",
    subtitle: "AI-Powered Attendance System",
    date: "May 2025",
    desc: "Developed an AI-powered attendance system using facial recognition for real-time student detection and automated attendance tracking. Built a live administration dashboard with attendance indicators and exportable reports to reduce manual attendance management.",
    tags: ["React.js", "Flask", "Python", "SQLite", "OpenCV", "Facial Recognition"],
    category: "Data & ML",
  },
  {
    title: "ReServe",
    subtitle: "NGO & Food Redistribution App",
    desc: "Developed a mobile application connecting NGOs with food shelters to streamline food redistribution and improve coordination. Integrated Firebase for backend/database management and Google Maps for location-based coordination. Represented at university under the UNO Global Change initiative.",
    tags: ["Flutter", "Firebase", "Google Maps"],
    category: "Mobile",
  },
  {
    title: "DNA/RNA Sequencer",
    subtitle: "Bioinformatics Analysis Platform",
    desc: "Bioinformatics application for analysing DNA and RNA sequences to identify genetic patterns using machine learning and data analysis techniques.",
    tags: ["Python", "Machine Learning", "Data Analysis", "Bioinformatics"],
    category: "Data & ML",
  },
];

const categories: ProjectCategory[] = ["All", "AI & Full-Stack", "Mobile", "Data & ML"];

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-10">
          <span className="section-badge">
            <FolderGit2 className="w-3.5 h-3.5" /> Selected Work
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-3">Projects</h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
            Full-stack platforms, AI intelligence engines, mobile apps, and ML tools built to solve real problems.
          </p>
        </Reveal>

        {/* Filter Pills */}
        <Reveal delay={60} className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-primary to-accent text-primary-foreground border-transparent shadow-md shadow-primary/25"
                  : "bg-card/70 text-muted-foreground border-border hover:text-foreground hover:border-accent/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((p, idx) => (
            <Reveal key={p.title} delay={idx * 70}>
              <div
                className={`section-card hover-glow h-full flex flex-col group ${
                  p.featured ? "border-accent/35" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-foreground text-xl group-hover:text-accent transition-colors">
                        {p.title}
                      </h3>
                      {p.featured && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30">
                          <Sparkles className="w-2.5 h-2.5" /> Featured
                        </span>
                      )}
                    </div>
                    {p.subtitle && (
                      <p className="text-xs sm:text-sm text-primary/90 font-medium mt-0.5">
                        {p.subtitle}
                      </p>
                    )}
                  </div>

                  {p.date && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground shrink-0 pt-1">
                      <Calendar className="w-3 h-3" /> {p.date}
                    </span>
                  )}
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed my-4 flex-1">
                  {p.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tags.map((t) => (
                    <span key={t} className="skill-tag text-xs py-1 px-2.5">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-border/60 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-mono text-muted-foreground">
                    {p.category}
                  </span>

                  {p.link ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg text-xs sm:text-sm font-medium hover:opacity-90 transition shadow-sm"
                    >
                      Live Demo <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs text-muted-foreground/70 font-mono">
                      Source / Demo on Request
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
