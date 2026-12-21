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

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/80"
          : "bg-background/0 border-b border-transparent"
      }`}
    >
      <div className="container-editorial h-16 flex items-center justify-between gap-4">
        <a
          href="#"
          className="text-[15px] font-semibold tracking-tight text-foreground hover:opacity-80 transition-opacity"
        >
          Abhinav Siddartha<span className="text-muted-foreground">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-item ${activeId === item.id ? "nav-item-active" : ""}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <a
            href="/resume.pdf"
            download="Abhinav_Siddartha_Chamarty_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground border border-border rounded-md px-3 py-1.5 hover:bg-secondary transition-colors"
          >
            Resume <ArrowDownToLine className="w-3.5 h-3.5 text-muted-foreground" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-1.5 text-foreground hover:text-muted-foreground transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md px-6 py-4 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileOpen(false)}
              className={`block py-2 text-sm transition-colors ${
                activeId === item.id ? "text-foreground font-medium" : "text-muted-foreground"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            download="Abhinav_Siddartha_Chamarty_Resume.pdf"
            onClick={() => setMobileOpen(false)}
            className="mt-3 pt-3 border-t border-border flex items-center justify-between text-sm font-medium text-foreground"
          >
            <span>Download Resume</span>
            <ArrowDownToLine className="w-4 h-4 text-muted-foreground" />
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
