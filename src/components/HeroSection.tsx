import { ArrowUpRight, ArrowDownToLine } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

const HeroSection = () => {
  return (
    <section id="about" className="pt-32 pb-20 md:pt-40 md:pb-24">
      <div className="container-editorial">
        <div className="grid md:grid-cols-[1fr_240px] gap-10 md:gap-14 items-start">
          <div>
            <p className="font-mono text-xs text-muted-foreground mb-5 flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Open to work · SDE, Full-Stack &amp; AI roles
            </p>

            <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.08] text-foreground mb-4">
              Chamarty Abhinav
              <br />
              Siddartha
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mb-8">
              Computer Science student at{" "}
              <span className="text-foreground">Sir Padampat Singhania University</span>{" "}
              building full-stack web software and applied AI systems. Previously interned at{" "}
              <span className="text-foreground">ICMR–NIN</span> and{" "}
              <span className="text-foreground">BHEL</span>.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-9">
              <a
                href="/resume.pdf"
                download="Abhinav_Siddartha_Chamarty_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-foreground text-background text-sm font-medium hover:bg-foreground/90 transition-colors"
              >
                Download Resume <ArrowDownToLine className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-border text-sm font-medium text-foreground hover:bg-secondary transition-colors"
              >
                Get in touch
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <a
                href="https://github.com/abhinavsiddartha"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
              >
                GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/c-abhinav-siddartha"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="mailto:abhinavchamarty@gmail.com"
                className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
              >
                abhinavchamarty@gmail.com <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="order-first md:order-last">
            <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-full md:h-[280px] rounded-lg overflow-hidden border border-border bg-card">
              <img
                src={profilePhoto}
                alt="Abhinav Siddartha Chamarty"
                className="w-full h-full object-cover object-top grayscale-[15%] hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <p className="hidden md:block font-mono text-[11px] text-muted-foreground mt-3 leading-relaxed">
              Hyderabad / Udaipur, India
              <br />
              B.Tech CSE · 2023 – 2027
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
