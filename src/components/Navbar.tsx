import { useState, useEffect } from "react";
import { Menu, X, ArrowDownToLine } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Certifications", id: "certifications" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [activeId, setActiveId] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const scrollPos = window.scrollY + 140;

      let current = "";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu when resizing to tablet/desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "bg-background/90 backdrop-blur-md border-b border-border/80"
          : "bg-background/0 border-b border-transparent"
      }`}
    >
      <div className="container-editorial h-16 flex items-center justify-between gap-3">
        <a
          href="#"
          onClick={() => setMobileOpen(false)}
          className="text-[15px] font-semibold tracking-tight text-foreground hover:opacity-80 transition-opacity whitespace-nowrap shrink-0"
        >
          Abhinav Siddartha<span className="text-muted-foreground">.</span>
        </a>

        <nav className="hidden md:flex items-center md:gap-5 lg:gap-7" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-item whitespace-nowrap ${activeId === item.id ? "nav-item-active" : ""}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />

          <a
            href="/resume.pdf"
            download="Abhinav_Siddartha_Chamarty_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground border border-border rounded-md px-3 py-1.5 hover:bg-secondary transition-colors whitespace-nowrap"
          >
            Resume <ArrowDownToLine className="w-3.5 h-3.5 text-muted-foreground" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-border text-foreground hover:bg-secondary transition-colors"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <div className="container-editorial py-3 space-y-0.5">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center min-h-[44px] px-1 text-[15px] transition-colors ${
                  activeId === item.id
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 mt-2 border-t border-border/70">
              <a
                href="/resume.pdf"
                download="Abhinav_Siddartha_Chamarty_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between min-h-[44px] px-1 text-[15px] font-medium text-foreground"
              >
                <span>Download Resume</span>
                <ArrowDownToLine className="w-4 h-4 text-muted-foreground" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
