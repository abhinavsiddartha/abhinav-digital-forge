import { ChevronDown, Download, ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";
import { useState, useEffect } from "react";

const titles = [
  "Full Stack Developer",
  "AI & GenAI Builder",
  "LLM & RAG Explorer",
  "DevOps Enthusiast",
];

const stats = [
  { value: "8.2", label: "B.Tech CGPA" },
  { value: "6+", label: "Shipped Projects" },
  { value: "2", label: "Internships" },
  { value: "11", label: "Certifications" },
];

const HeroSection = () => {
  const [displayText, setDisplayText] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (displayText.length < currentTitle.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentTitle.slice(0, displayText.length + 1));
        }, 75);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 1700);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 38);
      } else {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-12 overflow-hidden">
      {/* Subtle Grid & Ambient Glow Orbs */}
      <div className="absolute inset-0 bg-grid-pattern opacity-35 [mask-image:radial-gradient(ellipse_65%_60%_at_50%_40%,#000_40%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-24 left-[12%] w-64 h-64 rounded-full bg-primary/15 blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute bottom-24 right-[10%] w-72 h-72 rounded-full bg-accent/15 blur-3xl animate-float-reverse pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto">
        {/* Open to Work Badge */}
        <a
          href="#contact"
          className="mb-7 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 text-emerald-300 text-xs sm:text-sm font-medium backdrop-blur-md hover:bg-emerald-500/15 transition"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          Open to Work · SDE, Full-Stack & AI Roles
        </a>

        {/* Avatar with Rotating Gradient Halo */}
        <div className="relative mb-7">
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-primary via-accent to-emerald-400 opacity-70 blur-sm animate-spin-slow" />
          <div className="relative w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden border-[3px] border-background bg-card shadow-2xl">
            <img
              src={profilePhoto}
              alt="Chamarty Abhinav Siddartha"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-3">
          Chamarty <span className="text-gradient">Abhinav Siddartha</span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-accent font-medium mb-4 h-8 font-mono">
          {displayText}
          <span className="inline-block w-0.5 h-5 sm:h-6 bg-accent ml-1 align-middle animate-pulse" />
        </p>

        <p className="text-muted-foreground max-w-2xl text-sm sm:text-base leading-relaxed mb-8">
          B.Tech Computer Science student engineering scalable full-stack platforms and{" "}
          <span className="text-foreground/90 font-medium">Generative AI, LLM & RAG</span>{" "}
          solutions—combining clean architecture with research-driven impact.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-7">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-accent rounded-xl font-medium text-primary-foreground shadow-lg shadow-primary/25 hover:opacity-90 hover:-translate-y-0.5 transition-all"
          >
            View Projects <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="/resume.pdf"
            download="Abhinav_Siddartha_Chamarty_Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium bg-card/80 border border-border hover:border-accent/60 hover:text-accent hover:-translate-y-0.5 transition-all backdrop-blur-md"
          >
            <Download className="w-4 h-4" /> Download Resume
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium border border-border/80 text-muted-foreground hover:text-foreground hover:bg-muted/60 hover:-translate-y-0.5 transition-all"
          >
            Contact Me
          </a>
        </div>

        {/* Social Icon Row */}
        <div className="flex items-center gap-3 mb-10">
          {[
            { icon: Github, href: "https://github.com/abhinavsiddartha", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/c-abhinav-siddartha", label: "LinkedIn" },
            { icon: Mail, href: "mailto:abhinavchamarty@gmail.com", label: "Email" },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={social.label}
              className="p-2.5 rounded-lg border border-border/80 bg-card/60 text-muted-foreground hover:text-accent hover:border-accent/50 hover:-translate-y-0.5 transition-all"
            >
              <social.icon className="w-4 h-4" />
            </a>
          ))}
        </div>

        {/* Quick Stats Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl mb-10">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-border/70 bg-card/60 backdrop-blur-md px-4 py-3.5 hover:border-primary/40 transition-colors"
            >
              <p className="text-xl sm:text-2xl font-bold text-gradient">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        <a
          href="#about"
          aria-label="Scroll to About"
          className="animate-bounce text-muted-foreground hover:text-accent transition-colors"
        >
          <ChevronDown className="w-6 h-6" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
