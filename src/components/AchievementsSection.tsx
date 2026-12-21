import { Trophy, Award, Users, Globe2 } from "lucide-react";
import Reveal from "./Reveal";

const achievements = [
  {
    icon: Trophy,
    title: "ICMR–NIN INFUSE Summit 2025",
    desc: "Represented Team NutriVerse as Team Lead, selected among the top 33 teams out of 150+ applicants, showcasing NutriVikas — an AI-powered nutrition platform designed for dietary assessment and personalized health insights.",
  },
  {
    icon: Award,
    title: "NPTEL Entrepreneurship — Elite + Silver",
    desc: "Completed the 12-week certified Entrepreneurship course from IIT Madras (Jul–Oct 2025) with a consolidated score of 77% under the Skill India initiative.",
  },
  {
    icon: Globe2,
    title: "UNO Global Change Initiative Representative",
    desc: "Represented ReServe, an NGO & food redistribution mobile app, at the university level under the UNO Global Change initiative to highlight technology-driven social impact.",
  },
  {
    icon: Award,
    title: "Qualified Internal SIH Round 2025 (SIH25128)",
    desc: "Selected in the internal round of Smart India Hackathon 2025 for delivering an innovative, real-world technical solution.",
  },
  {
    icon: Trophy,
    title: "Top Position – SecurityBoat Community Quiz",
    desc: "Achieved top placement in the SecurityBoat cybersecurity & technology community quiz.",
  },
];

const leadership = [
  {
    role: "Volunteer, National Service Scheme (NSS)",
    period: "2023 – 2026",
    desc: "Contributed to social welfare initiatives and community service activities under the NSS.",
  },
  {
    role: "Volunteer & Delegate, SPIC MACAY",
    period: "2024 – 2026",
    desc: "Actively promoted Indian classical arts and culture by participating in international conventions and community outreach events.",
  },
];

const AchievementsSection = () => (
  <section id="achievements" className="py-24 px-6">
    <div className="max-w-5xl mx-auto">
      <Reveal className="text-center mb-12">
        <span className="section-badge">
          <Trophy className="w-3.5 h-3.5" /> Milestones & Impact
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gradient">
          Achievements & Leadership
        </h2>
      </Reveal>

      <div className="grid gap-4 mb-10">
        {achievements.map((a, idx) => (
          <Reveal key={a.title} delay={idx * 60}>
            <div className="section-card hover-glow p-5 md:p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center shrink-0 mt-0.5">
                <a.icon className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-base mb-1">{a.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{a.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Leadership & Roles */}
      <Reveal delay={100}>
        <div className="flex items-center gap-2 mb-5">
          <Users className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Leadership & Roles</h3>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-5">
        {leadership.map((item, idx) => (
          <Reveal key={item.role} delay={140 + idx * 70}>
            <div className="section-card hover-glow h-full p-5 md:p-6">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h4 className="font-semibold text-foreground text-base">{item.role}</h4>
                <span className="text-[11px] font-mono text-accent shrink-0">{item.period}</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default AchievementsSection;
