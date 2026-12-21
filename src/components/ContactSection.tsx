import { ArrowUpRight, Copy, Check, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import Reveal from "./Reveal";

const CONTACT_EMAIL = "abhinavchamarty@gmail.com";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email";
    if (!form.message.trim()) e.message = "Message is required";
    else if (form.message.trim().length < 5)
      e.message = "Please write a short message";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const buildMailtoLink = (name: string, email: string, message: string) => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Hi Abhinav,\n\n${message}\n\nBest regards,\n${name}\n(${email})`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };

    setLoading(true);
    setFallbackMailto(null);

    try {
      let sent = false;

      // 1) Primary: Vercel serverless function (/api/sendEmail via Resend)
      try {
        const res = await fetch("/api/sendEmail", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const contentType = res.headers.get("content-type") || "";
        if (res.ok && contentType.includes("application/json")) {
          const data = await res.json();
          if (data?.success) {
            sent = true;
          }
        }
      } catch {
        // Fall through to FormSubmit fallback
      }

      // 2) Automatic fallback: FormSubmit.co direct-to-Gmail (no Supabase or backend key needed)
      if (!sent) {
        try {
          const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name: payload.name,
              email: payload.email,
              message: payload.message,
              _subject: `New Portfolio Message from ${payload.name}`,
              _replyto: payload.email,
              _template: "table",
            }),
          });
          if (res.ok) {
            const data = await res.json();
            if (data?.success === "true" || data?.success === true) {
              sent = true;
            }
          }
        } catch {
          // Fall through to mailto fallback
        }
      }

      if (!sent) {
        setFallbackMailto(buildMailtoLink(payload.name, payload.email, payload.message));
        toast({
          title: "Couldn't send automatically",
          description: "Use the direct email link below to send your message.",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Message sent",
        description: "Thanks for reaching out — I'll get back to you shortly.",
      });
      setForm({ name: "", email: "", message: "" });
      setErrors({});
    } finally {
      setLoading(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      toast({ title: "Copied email address", description: CONTACT_EMAIL });
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard API may be unavailable
    }
  };

  return (
    <section id="contact" className="section-rule py-16 sm:py-20 md:py-24">
      <div className="container-editorial">
        <div className="grid md:grid-cols-[1fr_1.1fr] gap-10 md:gap-10 lg:gap-16 items-start">
          <Reveal className="min-w-0">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground mb-3">
              Contact
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mb-8">
              Open to internships, full-time roles, and technical collaborations. Send a note or reach out directly.
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3 border-b border-border/60 pb-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-foreground hover:opacity-80 transition-opacity break-all sm:break-normal min-w-0"
                >
                  {CONTACT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 py-1 px-1.5 font-mono text-[11px] text-muted-foreground hover:text-foreground transition-colors shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      Copied <Check className="w-3 h-3 text-emerald-500" />
                    </>
                  ) : (
                    <>
                      Copy <Copy className="w-3 h-3" />
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <a
                  href="tel:+919110731195"
                  className="text-muted-foreground hover:text-foreground transition-colors font-mono text-xs"
                >
                  +91 9110731195
                </a>
                <span className="font-mono text-[11px] text-muted-foreground/70">
                  Phone
                </span>
              </div>

              <div className="flex items-center gap-5 pt-2">
                <a
                  href="https://www.linkedin.com/in/c-abhinav-siddartha"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                >
                  LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://github.com/abhinavsiddartha"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                >
                  GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      setErrors({ ...errors, name: "" });
                    }}
                    className="w-full px-3.5 py-2.5 bg-card border border-border rounded-md text-base sm:text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground/50 transition-colors"
                  />
                  {errors.name && (
                    <p className="text-destructive text-xs mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      setErrors({ ...errors, email: "" });
                    }}
                    className="w-full px-3.5 py-2.5 bg-card border border-border rounded-md text-base sm:text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground/50 transition-colors"
                  />
                  {errors.email && (
                    <p className="text-destructive text-xs mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Write your message..."
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    setErrors({ ...errors, message: "" });
                  }}
                  className="w-full px-3.5 py-2.5 bg-card border border-border rounded-md text-base sm:text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground/50 transition-colors resize-none"
                />
                {errors.message && (
                  <p className="text-destructive text-xs mt-1">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-5 py-2.5 bg-foreground text-background rounded-md text-sm font-medium hover:bg-foreground/90 transition-colors disabled:opacity-50"
                >
                  {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {loading ? "Sending..." : "Send message"}
                </button>

                {fallbackMailto && (
                  <a
                    href={fallbackMailto}
                    className="inline-flex items-center gap-1 text-xs text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
                  >
                    Open in email client <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
