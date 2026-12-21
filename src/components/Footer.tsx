const Footer = () => (
  <footer className="border-t border-border/80 py-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
    <div className="container-editorial flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted-foreground">
      <p>© {new Date().getFullYear()} Abhinav Siddartha Chamarty</p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px]">
        <a
          href="/resume.pdf"
          download="Abhinav_Siddartha_Chamarty_Resume.pdf"
          className="hover:text-foreground transition-colors"
        >
          Resume
        </a>
        <a
          href="https://github.com/abhinavsiddartha"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/c-abhinav-siddartha"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors"
        >
          LinkedIn
        </a>
        <a href="#" className="hover:text-foreground transition-colors">
          Top ↑
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
