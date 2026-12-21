import Reveal from "./Reveal";

const education = [
  {
    degree: "B.Tech in Computer Science Engineering (Full Stack Development)",
    school: "Sir Padampat Singhania University · Udaipur",
    meta: "2023 – 2027 · CGPA 8.2",
  },
  {
    degree: "Intermediate (MPC)",
    school: "Railway Junior College · Hyderabad",
    meta: "2021 – 2023 · 81.3%",
  },
];

const leadership = [
  {
    role: "Volunteer, National Service Scheme (NSS)",
    period: "2023 – 2026",
    note: "Social welfare initiatives and community service activities.",
  },
  {
    role: "Volunteer & Delegate, SPIC MACAY",
    period: "2024 – 2026",
    note: "Promoting Indian classical arts and culture through conventions and outreach.",
  },
];

const recognition = [
  {
    title: "ICMR–NIN INFUSE Summit 2025",
    note: "Team Lead (Team NutriVerse) — selected among top 33 of 150+ teams showcasing NutriVikas.",
  },
  {
    title: "NPTEL Entrepreneurship — Elite + Silver",
    note: "77% consolidated score, 12-week IIT Madras course (Skill India).",
  },
  {
    title: "UNO Global Change Initiative",
    note: "Represented ReServe food redistribution app at university showcase.",
  },
  {
    title: "Smart India Hackathon 2025 (SIH25128)",
    note: "Qualified internal round.",
  },
  {
    title: "SecurityBoat Community Quiz",
    note: "Top position.",
  },
];

const EducationSection = () => (
  <section id="education" className="section-rule py-16 sm:py-20 md:py-24">
    <div className="container-editorial">
      <div className="grid md:grid-cols-2 gap-12 md:gap-10 lg:gap-16">
        {/* Left column: Education + Leadership */}
        <Reveal className="space-y-12">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground mb-7">
              Education
            </h2>
            <div className="space-y-6">
              {education.map((e) => (
                <div key={e.degree} className="border-l border-border pl-5">
                  <p className="font-mono text-[11px] text-muted-foreground mb-1">
                    {e.meta}
                  </p>
                  <h3 className="text-sm sm:text-[15px] font-medium text-foreground leading-snug">
                    {e.degree}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{e.school}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="section-label mb-5">Leadership &amp; Volunteering</h3>
            <div className="space-y-4">
              {leadership.map((l) => (
                <div key={l.role} className="flex flex-col gap-0.5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-3">
                    <p className="text-sm font-medium text-foreground">{l.role}</p>
                    <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                      {l.period}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">{l.note}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Right column: Achievements + Interests */}
        <Reveal delay={60} className="space-y-12">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground mb-7">
              Recognition
            </h2>
            <ul className="divide-y divide-border/60 border-t border-b border-border/60">
              {recognition.map((item) => (
                <li key={item.title} className="py-3.5">
                  <p className="text-sm font-medium text-foreground">{item.title}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 leading-relaxed">
                    {item.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="section-label mb-3">Outside of Work</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Watching movies, reading newspapers, group discussions, debate, driving, and physical fitness.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default EducationSection;
