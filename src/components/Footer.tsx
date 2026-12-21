import { Mail, Linkedin, Github, ArrowUp } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border/80 bg-nav-bg/60 backdrop-blur-md py-8 px-6">
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="text-center sm:text-left">
        <p className="text-sm font-medium text-foreground">
          © {new Date().getFullYear()} Chamarty Abhinav Siddartha
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          Full-Stack & AI Developer · Open to Work
        </p>
      </div>

      <div className="flex items-center gap-3">
        <a
          href="mailto:abhinavchamarty@gmail.com"
          aria-label="Email"
          className="p-2.5 rounded-lg border border-border/80 bg-card/60 text-accent hover:text-foreground hover:border-accent/50 transition"
        >
          <Mail className="w-4 h-4" />
        </a>
        <a
          href="https://www.linkedin.com/in/c-abhinav-siddartha"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="p-2.5 rounded-lg border border-border/80 bg-card/60 text-accent hover:text-foreground hover:border-accent/50 transition"
        >
          <Linkedin className="w-4 h-4" />
        </a>
        <a
          href="https://github.com/abhinavsiddartha"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="p-2.5 rounded-lg border border-border/80 bg-card/60 text-accent hover:text-foreground hover:border-accent/50 transition"
        >
          <Github className="w-4 h-4" />
        </a>
        <a
          href="#"
          aria-label="Back to top"
          className="ml-2 p-2.5 rounded-lg border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 transition"
        >
          <ArrowUp className="w-4 h-4" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
