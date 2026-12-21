import { Phone, Mail, Linkedin, Github, Send, Loader2, Copy, Check, ExternalLink } from "lucide-react";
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
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address";
    if (!form.message.trim()) e.message = "Message is required";
    else if (form.message.trim().length < 5) e.message = "Please write a short message";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const buildMailtoLink = (name: string, email: string, message: string) => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Abhinav,\n\n${message}\n\nBest regards,\n${name}\n(${email})`);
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
        // Fall through to zero-key FormSubmit fallback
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
          description: "Use the direct email button below to send your message straight to my inbox.",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Message sent!",
        description: "Thanks for reaching out — your message is on its way to my inbox.",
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
      toast({ title: "Email copied!", description: CONTACT_EMAIL });
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard API may be unavailable
    }
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-12">
          <span className="section-badge">
            <Mail className="w-3.5 h-3.5" /> Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-3">Contact Me</h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
            Have a role, collaboration, or project idea in mind? Send a message directly to my inbox.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          <Reveal delay={60}>
            <form onSubmit={handleSubmit} className="section-card hover-glow space-y-4 h-full">
              <div>
                <label htmlFor="contact-name" className="text-xs font-medium text-muted-foreground mb-1.5 block">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    setErrors({ ...errors, name: "" });
                  }}
                  className="w-full px-4 py-3 bg-muted/40 border border-border rounded-xl text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition"
                />
                {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="text-xs font-medium text-muted-foreground mb-1.5 block">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    setErrors({ ...errors, email: "" });
                  }}
                  className="w-full px-4 py-3 bg-muted/40 border border-border rounded-xl text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition"
                />
                {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="text-xs font-medium text-muted-foreground mb-1.5 block">
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  placeholder="Hi Abhinav, I'd love to discuss..."
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    setErrors({ ...errors, message: "" });
                  }}
                  className="w-full px-4 py-3 bg-muted/40 border border-border rounded-xl text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition resize-none"
                />
                {errors.message && <p className="text-destructive text-xs mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-primary to-accent rounded-xl font-medium text-primary-foreground flex items-center justify-center gap-2 hover:opacity-90 transition shadow-lg shadow-primary/20 disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                {loading ? "Sending..." : "Send Message"}
              </button>

              {fallbackMailto && (
                <a
                  href={fallbackMailto}
                  className="w-full py-2.5 px-4 rounded-xl border border-accent/40 bg-accent/10 text-accent text-sm font-medium flex items-center justify-center gap-2 hover:bg-accent/20 transition"
                >
                  Open Pre-filled Email to Abhinav <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </form>
          </Reveal>

          <Reveal delay={140} className="flex flex-col justify-center space-y-4">
            {[
              {
                icon: Mail,
                label: "Email",
                text: CONTACT_EMAIL,
                href: `mailto:${CONTACT_EMAIL}`,
                copyable: true,
              },
              {
                icon: Phone,
                label: "Phone",
                text: "+91 9110731195",
                href: "tel:+919110731195",
              },
              {
                icon: Linkedin,
                label: "LinkedIn",
                text: "linkedin.com/in/c-abhinav-siddartha",
                href: "https://www.linkedin.com/in/c-abhinav-siddartha",
                external: true,
              },
              {
                icon: Github,
                label: "GitHub",
                text: "github.com/abhinavsiddartha",
                href: "https://github.com/abhinavsiddartha",
                external: true,
              },
            ].map((c) => (
              <div
                key={c.label}
                className="section-card hover-glow p-4 md:p-5 flex items-center justify-between gap-3"
              >
                <a
                  href={c.href}
                  target={c.external ? "_blank" : undefined}
                  rel={c.external ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3.5 min-w-0 group flex-1"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center shrink-0 group-hover:border-accent/50 transition-colors">
                    <c.icon className="w-4 h-4 text-accent" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                      {c.label}
                    </p>
                    <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors truncate">
                      {c.text}
                    </p>
                  </div>
                </a>

                {c.copyable && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Copy email address"
                    className="p-2 rounded-lg border border-border/80 bg-muted/40 text-muted-foreground hover:text-accent hover:border-accent/40 transition shrink-0"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                )}
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
