import { useState } from "react";
import { Award, ExternalLink, Linkedin, Copy, Check, BadgeCheck } from "lucide-react";
import Reveal from "./Reveal";

type CertCategory = "All" | "AI & Cloud" | "Industry" | "Research" | "Data & SQL";

interface Certificate {
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  link?: string;
  linkType?: "verify" | "linkedin";
  category: Exclude<CertCategory, "All">;
  note?: string;
}

const certificates: Certificate[] = [
  {
    title: "Claude Academy: Building with the Claude API",
    issuer: "Anthropic",
    issued: "Dec 2026",
    credentialId: "dcc09191be73923b7539d29473a3018a",
    link: "https://academy.claude.com/verify/dcc09191be73923b7539d29473a3018a",
    linkType: "verify",
    category: "AI & Cloud",
  },
  {
    title: "Claude Academy: Claude Code in Action",
    issuer: "Anthropic",
    issued: "Oct 2026",
    credentialId: "352ae928d7e00f2057c109f9484e7920",
    link: "https://academy.claude.com/verify/352ae928d7e00f2057c109f9484e7920",
    linkType: "verify",
    category: "AI & Cloud",
  },
  {
    title: "Destination Dr. Reddy's 3.0",
    issuer: "Dr. Reddy's Laboratories",
    issued: "Oct 2026",
    link: "https://www.linkedin.com/in/c-abhinav-siddartha/overlay/Certifications/1652663246/treasury/?profileId=ACoAAEP6EWEBUJ9DSWlz9LnbWuV_23oMU5SFL8E",
    linkType: "linkedin",
    category: "Industry",
  },
  {
    title: "Claude Academy: Claude 101",
    issuer: "Anthropic",
    issued: "Oct 2026",
    credentialId: "95eac7c4c6809d6b25841be5bc668818",
    link: "https://academy.claude.com/verify/95eac7c4c6809d6b25841be5bc668818",
    linkType: "verify",
    category: "AI & Cloud",
  },
  {
    title: "From the Earth to the Near-Earth Space",
    issuer: "Indian Institute of Remote Sensing (IIRS), ISRO",
    issued: "Aug 2026",
    credentialId: "2026234652747",
    link: "https://www.linkedin.com/in/c-abhinav-siddartha/overlay/Certifications/106698037/treasury/?profileId=ACoAAEP6EWEBUJ9DSWlz9LnbWuV_23oMU5SFL8E",
    linkType: "linkedin",
    category: "Research",
  },
  {
    title: "Wells Fargo – Software Engineering Job Simulation",
    issuer: "Forage",
    issued: "Jun 2026",
    credentialId: "bicBh9fLCydpLst8L",
    link: "https://www.theforage.com/completion-certificates/nkmk7gJitYs4TBvoA/9Wvq4L2WCFQDyyPp3_nkmk7gJitYs4TBvoA_6980974e3d1849ccff536498_1780902313699_completion_certificate.pdf",
    linkType: "verify",
    category: "Industry",
  },
  {
    title: "Third Bridge – Client Service Delivery Job Simulation",
    issuer: "Forage",
    issued: "Jun 2026",
    credentialId: "Xgvzsh8qyPAFf77Gi",
    link: "https://www.theforage.com/completion-certificates/3HY7euLNHJL494MHd/xzwFBbxXQCacYTL6g_3HY7euLNHJL494MHd_6980974e3d1849ccff536498_1780306331878_completion_certificate.pdf",
    linkType: "verify",
    category: "Industry",
  },
  {
    title: "Tata – GenAI Powered Data Analytics Job Simulation",
    issuer: "Forage",
    issued: "Jun 2026",
    credentialId: "EwLD7rAGpXashBHhf",
    link: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_6980974e3d1849ccff536498_1780294801759_completion_certificate.pdf",
    linkType: "verify",
    category: "AI & Cloud",
  },
  {
    title: "ICMR-NIN INFUSE",
    issuer: "ICMR–National Institute of Nutrition",
    issued: "Dec 2025",
    link: "https://www.linkedin.com/in/c-abhinav-siddartha/overlay/Certifications/479707281/treasury/?profileId=ACoAAEP6EWEBUJ9DSWlz9LnbWuV_23oMU5SFL8E",
    linkType: "linkedin",
    category: "Research",
  },
  {
    title: "SQL and Relational Databases 101",
    issuer: "Cognitive Class",
    issued: "Nov 2025",
    credentialId: "29ff87f697514d7a956af46d8d7f637d",
    link: "https://courses.cognitiveclass.ai/certificates/29ff87f697514d7a956af46d8d7f637d",
    linkType: "verify",
    category: "Data & SQL",
  },
  {
    title: "Entrepreneurship (Elite + Silver · 77%)",
    issuer: "NPTEL — IIT Madras",
    issued: "Jul–Oct 2025",
    category: "Industry",
    note: "12-week certified course under Skill India initiative",
  },
];

const certCategories: CertCategory[] = ["All", "AI & Cloud", "Industry", "Research", "Data & SQL"];

const CertificationsSection = () => {
  const [activeCategory, setActiveCategory] = useState<CertCategory>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered =
    activeCategory === "All"
      ? certificates
      : certificates.filter((c) => c.category === activeCategory);

  const handleCopy = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section id="certifications" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-10">
          <span className="section-badge">
            <BadgeCheck className="w-3.5 h-3.5" /> Verified Learning
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-3">
            Certifications
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto">
            Industry credentials, AI certifications from Anthropic, research programs with ISRO & ICMR–NIN, and practical job simulations.
          </p>
        </Reveal>

        {/* Category Filter Tabs */}
        <Reveal delay={60} className="flex flex-wrap justify-center gap-2 mb-10">
          {certCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-primary to-accent text-primary-foreground border-transparent shadow-md shadow-primary/25"
                  : "bg-card/70 text-muted-foreground border-border hover:text-foreground hover:border-accent/40"
              }`}
            >
              {cat}
              <span className="ml-1.5 opacity-75 text-[11px]">
                {cat === "All"
                  ? certificates.length
                  : certificates.filter((c) => c.category === cat).length}
              </span>
            </button>
          ))}
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((cert, idx) => (
            <Reveal key={cert.title} delay={idx * 45}>
              <div className="section-card hover-glow h-full flex flex-col p-5 md:p-6 group">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-[11px] font-mono text-accent bg-accent/10 border border-accent/20 px-2.5 py-0.5 rounded-full">
                    {cert.issued}
                  </span>
                </div>

                <h3 className="font-semibold text-foreground text-base leading-snug mb-1.5 group-hover:text-accent transition-colors">
                  {cert.title}
                </h3>

                <p className="text-xs sm:text-sm text-muted-foreground mb-3 flex-1">
                  {cert.issuer}
                  {cert.note && (
                    <span className="block text-xs text-muted-foreground/80 mt-1">
                      {cert.note}
                    </span>
                  )}
                </p>

                {cert.credentialId && (
                  <button
                    type="button"
                    onClick={() => handleCopy(cert.credentialId!)}
                    title="Click to copy Credential ID"
                    className="mb-4 w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-muted/40 border border-border/70 text-[11px] font-mono text-muted-foreground hover:text-foreground hover:border-accent/40 transition text-left"
                  >
                    <span className="truncate">ID: {cert.credentialId}</span>
                    {copiedId === cert.credentialId ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <Copy className="w-3 h-3 shrink-0 opacity-70" />
                    )}
                  </button>
                )}

                <div className="pt-3 border-t border-border/60 flex items-center justify-between gap-2 mt-auto">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                    {cert.category}
                  </span>

                  {cert.link ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition ${
                        cert.linkType === "verify"
                          ? "bg-accent/15 text-accent border border-accent/30 hover:bg-accent/25"
                          : "bg-primary/15 text-primary border border-primary/30 hover:bg-primary/25"
                      }`}
                    >
                      {cert.linkType === "verify" ? (
                        <>
                          Verify <ExternalLink className="w-3 h-3" />
                        </>
                      ) : (
                        <>
                          <Linkedin className="w-3 h-3" /> View on LinkedIn
                        </>
                      )}
                    </a>
                  ) : (
                    <span className="text-[11px] text-muted-foreground/75 font-mono">
                      Skill India Verified
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
