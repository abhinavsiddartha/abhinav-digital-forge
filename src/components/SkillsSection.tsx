import Reveal from "./Reveal";

const skillGroups = [
  {
    label: "Programming Languages",
    items: "Python, JavaScript, Java, Dart, Swift",
  },
  {
    label: "AI & Generative AI",
    items: "Generative AI, LLMs, RAG, Prompt Engineering, AI APIs & Integration",
  },
  {
    label: "Data & Analytics",
    items: "Pandas, NumPy, SQL, PostgreSQL, MySQL, Data Analysis",
  },
  {
    label: "Web Development",
    items: "React.js, Node.js, HTML, CSS, REST APIs",
  },
  {
    label: "App Dev & Databases",
    items: "MongoDB, Firebase, Firestore, Git, GitHub",
  },
  {
    label: "Frameworks & Tools",
    items: "Spring Boot, OpenCV, SwiftUI, Flutter, UI/UX, CI/CD, DevOps",
  },
];

const SkillsSection = () => (
  <section id="skills" className="section-rule py-16 sm:py-20 md:py-24">
    <div className="container-editorial">
      <Reveal className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8 sm:mb-10">
        <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">
          Skills
        </h2>
        <span className="section-label">Technical Stack</span>
      </Reveal>

      <div className="divide-y divide-border/70 border-t border-b border-border/70">
        {skillGroups.map((group, idx) => (
          <Reveal key={group.label} delay={idx * 35}>
            <div className="py-4 sm:py-5 grid sm:grid-cols-[200px_1fr] md:grid-cols-[220px_1fr] lg:grid-cols-[240px_1fr] gap-1 sm:gap-8 items-baseline hover:bg-card/40 transition-colors sm:-mx-3 sm:px-3 rounded-sm">
              <dt className="text-sm font-medium text-foreground">
                {group.label}
              </dt>
              <dd className="text-sm text-muted-foreground leading-relaxed">
                {group.items}
              </dd>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
