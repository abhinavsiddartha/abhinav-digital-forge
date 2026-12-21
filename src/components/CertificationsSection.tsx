import { useState } from "react";
import { ArrowUpRight, Copy, Check, ChevronDown, ChevronUp } from "lucide-react";
import Reveal from "./Reveal";

type CertFilter = "All" | "AI" | "Industry" | "Research" | "Data";

interface Certificate {
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  link?: string;
  linkLabel?: "Verify" | "LinkedIn";
  category: Exclude<CertFilter, "All">;
}

const certificates: Certificate[] = [
  {
    title: "Claude Academy: Building with the Claude API",
    issuer: "Anthropic",
    issued: "Dec 2026",
    credentialId: "dcc09191be73923b7539d29473a3018a",
    link: "https://academy.claude.com/verify/dcc09191be73923b7539d29473a3018a",
    linkLabel: "Verify",
    category: "AI",
  },
  {
    title: "Claude Academy: Claude Code in Action",
    issuer: "Anthropic",
    issued: "Oct 2026",
    credentialId: "352ae928d7e00f2057c109f9484e7920",
    link: "https://academy.claude.com/verify/352ae928d7e00f2057c109f9484e7920",
    linkLabel: "Verify",
    category: "AI",
  },
  {
    title: "Claude Academy: Claude 101",
    issuer: "Anthropic",
    issued: "Oct 2026",
    credentialId: "95eac7c4c6809d6b25841be5bc668818",
    link: "https://academy.claude.com/verify/95eac7c4c6809d6b25841be5bc668818",
    linkLabel: "Verify",
    category: "AI",
  },
  {
    title: "From the Earth to the Near-Earth Space",
    issuer: "IIRS, ISRO",
    issued: "Aug 2026",
    credentialId: "2026234652747",
    link: "https://www.linkedin.com/in/c-abhinav-siddartha/overlay/Certifications/106698037/treasury/?profileId=ACoAAEP6EWEBUJ9DSWlz9LnbWuV_23oMU5SFL8E",
    linkLabel: "LinkedIn",
    category: "Research",
  },
  {
    title: "Tata – GenAI Powered Data Analytics Job Simulation",
    issuer: "Forage",
    issued: "Jun 2026",
    credentialId: "EwLD7rAGpXashBHhf",
    link: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_6980974e3d1849ccff536498_1780294801759_completion_certificate.pdf",
    linkLabel: "Verify",
    category: "AI",
  },
  {
    title: "Wells Fargo – Software Engineering Job Simulation",
    issuer: "Forage",
    issued: "Jun 2026",
    credentialId: "bicBh9fLCydpLst8L",
    link: "https://www.theforage.com/completion-certificates/nkmk7gJitYs4TBvoA/9Wvq4L2WCFQDyyPp3_nkmk7gJitYs4TBvoA_6980974e3d1849ccff536498_1780902313699_completion_certificate.pdf",
    linkLabel: "Verify",
    category: "Industry",
  },
  {
    title: "Destination Dr. Reddy's 3.0",
    issuer: "Dr. Reddy's Laboratories",
    issued: "Oct 2026",
    link: "https://www.linkedin.com/in/c-abhinav-siddartha/overlay/Certifications/1652663246/treasury/?profileId=ACoAAEP6EWEBUJ9DSWlz9LnbWuV_23oMU5SFL8E",
    linkLabel: "LinkedIn",
    category: "Industry",
  },
  {
    title: "Third Bridge – Client Service Delivery Job Simulation",
    issuer: "Forage",
    issued: "Jun 2026",
    credentialId: "Xgvzsh8qyPAFf77Gi",
    link: "https://www.theforage.com/completion-certificates/3HY7euLNHJL494MHd/xzwFBbxXQCacYTL6g_3HY7euLNHJL494MHd_6980974e3d1849ccff536498_1780306331878_completion_certificate.pdf",
    linkLabel: "Verify",
    category: "Industry",
  },
  {
    title: "ICMR–NIN INFUSE",
    issuer: "ICMR–National Institute of Nutrition",
    issued: "Dec 2025",
    link: "https://www.linkedin.com/in/c-abhinav-siddartha/overlay/Certifications/479707281/treasury/?profileId=ACoAAEP6EWEBUJ9DSWlz9LnbWuV_23oMU5SFL8E",
    linkLabel: "LinkedIn",
    category: "Research",
  },
  {
    title: "SQL and Relational Databases 101",
    issuer: "Cognitive Class",
    issued: "Nov 2025",
    credentialId: "29ff87f697514d7a956af46d8d7f637d",
    link: "https://courses.cognitiveclass.ai/certificates/29ff87f697514d7a956af46d8d7f637d",
    linkLabel: "Verify",
    category: "Data",
  },
  {
    title: "Entrepreneurship (Elite + Silver, 77%)",
    issuer: "NPTEL — IIT Madras",
    issued: "Jul–Oct 2025",
    category: "Industry",
  },
];

const filters: CertFilter[] = ["All", "AI", "Industry", "Research", "Data"];
const DEFAULT_VISIBLE = 6;

const CertificationsSection = () => {
  const [active, setActive] = useState<CertFilter>("All");
  const [expanded, setExpanded] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered =
    active === "All"
      ? certificates
      : certificates.filter((c) => c.category === active);

  const shown =
    active === "All" && !expanded ? filtered.slice(0, DEFAULT_VISIBLE) : filtered;

  const canToggle = active === "All" && filtered.length > DEFAULT_VISIBLE;

  const handleCopy = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard may be unavailable
    }
  };

  return (
    <section id="certifications" className="section-rule py-16 sm:py-20 md:py-24">
      <div className="container-editorial">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">
              Certifications
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {certificates.length} credentials across AI, software engineering, and research.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border/60 sm:border-none pb-2 sm:pb-0">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                className={`text-[13px] pb-1 transition-colors border-b ${
                  active === f
                    ? "text-foreground border-foreground font-medium"
                    : "text-muted-foreground border-transparent hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="divide-y divide-border/70 border-t border-b border-border/70">
          {shown.map((cert) => (
            <div
              key={cert.title}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-6 hover:bg-card/40 transition-colors sm:-mx-3 sm:px-3 rounded-sm"
            >
              <div className="min-w-0">
                <h3 className="text-sm sm:text-[15px] font-medium text-foreground leading-snug">
                  {cert.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground mt-1">
                  <span>{cert.issuer}</span>
                  {cert.credentialId && (
                    <button
                      type="button"
                      onClick={() => handleCopy(cert.credentialId!)}
                      title="Copy credential ID"
                      className="inline-flex items-center gap-1 py-0.5 font-mono text-[11px] text-muted-foreground/75 hover:text-foreground transition-colors"
                    >
                      <span>· ID {cert.credentialId.slice(0, 10)}{cert.credentialId.length > 10 ? "…" : ""}</span>
                      {copiedId === cert.credentialId ? (
                        <Check className="w-3 h-3 text-emerald-500" />
                      ) : (
                        <Copy className="w-2.5 h-2.5" />
                      )}
                    </button>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-5 shrink-0 pt-0.5 sm:pt-0">
                <span className="font-mono text-[11px] text-muted-foreground/80">
                  {cert.issued}
                </span>

                {cert.link ? (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground transition-colors sm:w-[72px] justify-end py-0.5"
                  >
                    {cert.linkLabel} <ArrowUpRight className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-muted-foreground/60 sm:w-[72px] text-right">
                    Skill India
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {canToggle && (
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 min-h-[38px] text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {expanded ? (
                <>
                  Show fewer <ChevronUp className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  Show all {certificates.length} certifications <ChevronDown className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default CertificationsSection;
