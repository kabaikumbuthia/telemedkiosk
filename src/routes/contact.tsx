import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout, PageHeader } from "@/components/PageLayout";
import { Mail, Phone, MessageCircle, Send, HelpCircle, ArrowRight } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Telemedkiosk | info@telemedkiosk.com | (866) 571-0082" },
      { name: "description", content: "Get in touch with Telemedkiosk. Questions about our telehealth service? Email info@telemedkiosk.com or call +1 (866) 571-0082. Available 24/7." },
      { property: "og:title", content: "Contact Telemedkiosk" },
      { property: "og:description", content: "Reach our team — we respond within one business day." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  subject: z.enum(["General Inquiry", "Billing Question", "Technical Support", "Provider Application", "Other"]),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(2000),
});

function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0])] = issue.message;
      setErrors(errs);
      setStatus("error");
      return;
    }
    setErrors({});
    // Compose mailto fallback
    const body = `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nPhone: ${parsed.data.phone || "—"}\nSubject: ${parsed.data.subject}\n\n${parsed.data.message}`;
    window.location.href = `mailto:info@telemedkiosk.com?subject=${encodeURIComponent("[Telemedkiosk] " + parsed.data.subject)}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
    (e.target as HTMLFormElement).reset();
  };

  const fieldClass = "w-full h-12 rounded-xl border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition";

  return (
    <PageLayout>
      <PageHeader
        eyebrow="Contact us"
        title="Get in Touch"
        subtitle="Have a question before booking? Reach out and we will respond within one business day. For immediate medical needs, please book a consultation directly."
      />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10">
          <aside className="space-y-4">
            <a href="mailto:info@telemedkiosk.com" className="block rounded-2xl border bg-card p-6 shadow-card hover:-translate-y-0.5 transition">
              <div className="h-11 w-11 rounded-2xl bg-brand-soft text-brand grid place-items-center"><Mail className="h-5 w-5" /></div>
              <p className="mt-4 text-xs uppercase tracking-wider text-muted-foreground">Email</p>
              <p className="mt-1 font-semibold">info@telemedkiosk.com</p>
            </a>
            <a href="tel:+18665710082" className="block rounded-2xl border bg-card p-6 shadow-card hover:-translate-y-0.5 transition">
              <div className="h-11 w-11 rounded-2xl bg-teal/15 text-teal grid place-items-center"><Phone className="h-5 w-5" /></div>
              <p className="mt-4 text-xs uppercase tracking-wider text-muted-foreground">Phone</p>
              <p className="mt-1 font-semibold">+1 (866) 571-0082</p>
            </a>
            <a
              href="https://wa.me/254704365900"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border bg-card p-6 shadow-card hover:-translate-y-0.5 transition"
            >
              <div className="h-11 w-11 rounded-2xl bg-[#25D366]/15 text-[#25D366] grid place-items-center"><MessageCircle className="h-5 w-5" /></div>
              <p className="mt-4 text-xs uppercase tracking-wider text-muted-foreground">WhatsApp</p>
              <p className="mt-1 font-semibold">+254 704 365 900</p>
            </a>
          </aside>

          <form onSubmit={onSubmit} className="rounded-3xl border bg-card p-7 md:p-9 shadow-card">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Full Name *</label>
                <input name="name" required maxLength={100} className={`mt-1.5 ${fieldClass}`} />
                {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Email Address *</label>
                <input name="email" type="email" required maxLength={255} className={`mt-1.5 ${fieldClass}`} />
                {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Phone Number</label>
                <input name="phone" maxLength={30} className={`mt-1.5 ${fieldClass}`} />
              </div>
              <div>
                <label className="text-sm font-medium">Subject *</label>
                <select name="subject" required defaultValue="General Inquiry" className={`mt-1.5 ${fieldClass}`}>
                  <option>General Inquiry</option>
                  <option>Billing Question</option>
                  <option>Technical Support</option>
                  <option>Provider Application</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div className="mt-4">
              <label className="text-sm font-medium">Message *</label>
              <textarea name="message" required minLength={10} maxLength={2000} rows={6} className={`mt-1.5 w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition`} />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
            </div>
            <div className="mt-6 flex items-center justify-between gap-4 flex-wrap">
              <p className="text-xs text-muted-foreground">We respond within one business day.</p>
              <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-brand text-brand-foreground font-semibold h-12 px-6 shadow-soft hover:-translate-y-0.5 transition">
                <Send className="h-4 w-4" /> Send Message
              </button>
            </div>
            {status === "sent" && (
              <p className="mt-4 text-sm text-teal">Opening your email client to send. Thank you!</p>
            )}
          </form>
        </div>
      </section>

      {/* QUICK FAQ */}
      <section className="border-t border-border/60 bg-brand-soft/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between gap-4 flex-wrap mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-brand font-semibold mb-2">Quick answers</p>
              <h2 className="font-display text-3xl font-bold">Common booking questions</h2>
            </div>
            <Link to="/faq" className="inline-flex items-center gap-2 text-brand font-semibold hover:gap-3 transition-all text-sm">
              See all FAQs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { q: "How much does a consultation cost?", a: "$45 flat — no insurance, no hidden fees, no surprise bills." },
              { q: "Do I need insurance to book?", a: "No. Telemedkiosk is a cash-pay service. Major credit and debit cards accepted." },
              { q: "When are clinicians available?", a: "24 hours a day, 7 days a week, 365 days a year — including holidays." },
              { q: "Do I need to download an app?", a: "No app required. You'll receive a secure access link by text and email." },
              { q: "Can you send a prescription to my pharmacy?", a: "Yes — when clinically appropriate, prescriptions go directly to your preferred pharmacy." },
              { q: "What if I need to reschedule?", a: "You can reschedule directly through the Tebra portal link in your confirmation email." },
            ].map((item) => (
              <div key={item.q} className="rounded-2xl border bg-card p-5 shadow-card">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-xl bg-brand-soft text-brand grid place-items-center shrink-0">
                    <HelpCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{item.q}</p>
                    <p className="mt-1.5 text-sm text-foreground/70 leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
