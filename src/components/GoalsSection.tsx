import Reveal from "./Reveal";

const GoalsSection = () => (
  <section className="section-rule py-12 sm:py-14 md:py-16">
    <div className="container-editorial">
      <Reveal className="grid md:grid-cols-[160px_1fr] lg:grid-cols-[180px_1fr] gap-3 md:gap-8 lg:gap-10 items-baseline">
        <span className="section-label">Currently / Next</span>
        <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed max-w-2xl">
          Going deeper into{" "}
          <span className="text-foreground">agentic AI workflows, production RAG, and CI/CD pipelines</span>{" "}
          while building reliable full-stack applications. Actively{" "}
          <span className="text-foreground">open to work</span> for Software Engineering, Full-Stack, and AI/GenAI internships or entry-level roles (Class of 2027).
        </p>
      </Reveal>
    </div>
  </section>
);

export default GoalsSection;
