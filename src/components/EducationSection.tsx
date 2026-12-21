import { GraduationCap, MapPin, Calendar } from "lucide-react";
import Reveal from "./Reveal";

const education = [
  {
    period: "2023 – 2027",
    title: "B.Tech – Computer Science Engineering (Full Stack Development)",
    institution: "Sir Padampat Singhania University",
    score: "CGPA: 8.2",
    location: "Udaipur, India",
    current: true,
  },
  {
    period: "2021 – 2023",
    title: "Intermediate – MPC",
    institution: "Railway Junior College",
    score: "Percentage: 81.3%",
    location: "Hyderabad, India",
    current: false,
  },
];

const EducationSection = () => (
  <section id="education" className="py-24 px-6">
    <div className="max-w-4xl mx-auto">
      <Reveal className="text-center mb-12">
        <span className="section-badge">
          <GraduationCap className="w-3.5 h-3.5" /> Academic Background
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gradient">Education</h2>
      </Reveal>

      <div className="relative pl-8 sm:pl-10 border-l-2 border-primary/35 space-y-8">
        {education.map((e, idx) => (
          <Reveal key={e.period} delay={idx * 100}>
            <div className="relative">
              <div
                className={`absolute -left-[2.55rem] sm:-left-[3.05rem] top-6 w-4 h-4 rounded-full border-4 border-background ${
                  e.current ? "bg-accent shadow-lg shadow-accent/60" : "bg-primary"
                }`}
              />
              <div className="section-card hover-glow">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-accent text-xs font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/25">
                    <Calendar className="w-3 h-3" /> {e.period}
                  </span>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/15 text-primary border border-primary/30">
                    {e.score}
                  </span>
                </div>

                <h3 className="font-bold text-foreground text-lg sm:text-xl mb-1">{e.title}</h3>
                <p className="text-foreground/80 font-medium text-sm sm:text-base">{e.institution}</p>
                <p className="inline-flex items-center gap-1.5 text-muted-foreground text-xs sm:text-sm mt-2">
                  <MapPin className="w-3.5 h-3.5 text-accent" /> {e.location}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default EducationSection;
