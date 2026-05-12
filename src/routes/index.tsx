import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Star, ShieldCheck, BadgeCheck, Clock, CreditCard, Stethoscope, Calendar, Video, ClipboardCheck, Wind, Droplets, HeartPulse, Brain, Flower2, Sparkles } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { BookNowButton } from "@/components/BookNowButton";
import { TrustBar } from "@/components/TrustBar";
import heroImg from "@/assets/hero.jpg";
import hipaaBadge from "@/assets/hipaa-badge.png";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const pillars = [
  {
    title: "Quality",
    icon: BadgeCheck,
    body: "Board-certified, fully licensed clinicians. Stringently verified. Every provider meets the same standards as your local clinic — just accessible from your couch.",
    color: "text-brand bg-brand-soft",
  },
  {
    title: "Convenience",
    icon: Clock,
    body: "Book online in 2 minutes. No app download required. Consult via phone or video from anywhere. Confirmations, intake forms, and access link delivered by text and email.",
    color: "text-teal bg-teal/10",
  },
  {
    title: "Affordability",
    icon: CreditCard,
    body: "$45 flat. No insurance needed. No hidden fees. No surprise bills. Major credit and debit cards accepted.",
    color: "text-coral bg-coral/10",
  },
];

const steps = [
  {
    n: "01",
    title: "Book Online",
    icon: Calendar,
    body: 'Click "Book Your Appointment." Self-schedule in under 2 minutes. Receive your access link, intake and consent forms by email and text.',
  },
  {
    n: "02",
    title: "Connect with Your Clinician",
    icon: Video,
    body: "At your appointment time, click the access link — no app required. Connect by phone or video from your mobile device or computer, anywhere you have internet access.",
  },
  {
    n: "03",
    title: "Get Your Treatment Plan",
    icon: ClipboardCheck,
    body: "Receive a personalized treatment plan at the end of your consultation. If appropriate, your prescription is sent directly to your preferred pharmacy.",
  },
];

const services = [
  { slug: "upper-respiratory", icon: Wind, title: "Upper Respiratory", body: "Sinus infections, sore throat, ear infections, pink eye", color: "bg-brand-soft text-brand" },
  { slug: "uti-urological", icon: Droplets, title: "UTI & Urological", body: "Urinary tract infections, kidney infections, prostate care", color: "bg-teal/10 text-teal" },
  { slug: "chronic-conditions", icon: HeartPulse, title: "Chronic Conditions", body: "Diabetes, high blood pressure, thyroid, cholesterol", color: "bg-coral/10 text-coral" },
  { slug: "mental-health", icon: Brain, title: "Mental Health", body: "Anxiety, depression, insomnia, addiction support", color: "bg-[oklch(0.78_0.14_290)]/15 text-[oklch(0.45_0.18_290)]" },
  { slug: "womens-health", icon: Flower2, title: "Women's Health", body: "Yeast infections, birth control, PCOS, menopause", color: "bg-sun/20 text-[oklch(0.45_0.15_50)]" },
  { slug: "skin-conditions", icon: Sparkles, title: "Skin Conditions", body: "Acne, shingles, eczema, rashes, fungal infections", color: "bg-mint/20 text-[oklch(0.4_0.12_155)]" },
];

const reviews = [
  {
    quote: "I had a sinus infection on a Sunday. I booked Telemedkiosk and was seen within the hour. Had my prescription at the pharmacy by evening.",
    name: "M.T.",
    cond: "Sinus Infection",
  },
  {
    quote: "Managing my diabetes has never been easier. From my phone during lunch breaks.",
    name: "R.O.",
    cond: "Diabetes Management",
  },
  {
    quote: "Saved me $300 vs. urgent care. My son's ear infection treated in 20 minutes for $45.",
    name: "D.M.",
    cond: "Ear Infection",
  },
];

function HomePage() {
  return (
    <PageLayout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero-gradient">
        <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-card border px-3 py-1.5 text-xs font-semibold shadow-card">
                <span className="h-2 w-2 rounded-full bg-mint animate-pulse" />
                Clinicians online now · 24/7/365
              </div>
              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
                See a <span className="text-gradient-brand">board-certified clinician</span> today — from anywhere.
              </h1>
              <p className="mt-5 text-lg text-foreground/75 max-w-xl">
                Telemedkiosk connects you with a licensed clinician via phone or video, 24/7/365.
                No waiting room. No insurance needed. <strong className="text-foreground">$45 flat.</strong>
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <BookNowButton size="lg" label="Book Your Appointment — $45 Flat" />
                <Link to="/services" className="inline-flex items-center gap-2 h-14 px-5 rounded-full border bg-card hover:bg-secondary font-semibold text-sm transition">
                  See All Services
                </Link>
                <Link to="/how-it-works" className="inline-flex items-center gap-2 h-14 px-5 rounded-full text-sm font-semibold text-foreground/80 hover:text-brand transition">
                  How It Works <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-8 flex items-center gap-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-sun text-sun" />
                    ))}
                  </div>
                  <span className="text-sm">
                    <strong>5.0</strong> · 78+ verified reviews
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <ShieldCheck className="h-4 w-4 text-teal" /> HIPAA Compliant
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-br from-brand/20 to-teal/20 rounded-[2.5rem] blur-2xl" />
              <div className="relative rounded-[2rem] overflow-hidden border shadow-soft">
                <img
                  src={heroImg}
                  alt="Patient consulting with a clinician on her phone from home"
                  width={1280}
                  height={1280}
                  className="w-full h-full object-cover aspect-square"
                />
              </div>
              {/* Floating chip 1 */}
              <div className="absolute -left-3 top-8 bg-card border rounded-2xl shadow-card px-4 py-3 flex items-center gap-3 max-w-[220px]">
                <div className="h-10 w-10 rounded-full bg-brand-soft grid place-items-center">
                  <Stethoscope className="h-5 w-5 text-brand" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Now consulting</p>
                  <p className="text-sm font-semibold">Dr. Anthony N., APRN</p>
                </div>
              </div>
              {/* Floating chip 2 */}
              <div className="absolute -right-2 bottom-10 bg-card border rounded-2xl shadow-card px-4 py-3">
                <p className="text-xs text-muted-foreground">Avg. wait</p>
                <p className="text-2xl font-display font-bold text-brand">~12 min</p>
              </div>
              {/* HIPAA badge */}
              <div className="absolute -bottom-6 left-6 bg-card border rounded-2xl shadow-card p-2 flex items-center gap-2">
                <img src={hipaaBadge} alt="HIPAA Compliant" width={120} height={48} className="h-10 w-auto object-contain" loading="lazy" />
              </div>
            </div>
          </div>

          <div className="mt-16">
            <TrustBar />
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.22em] text-brand font-semibold mb-3">Why Telemedkiosk</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold">Better than your alternatives.</h2>
          <p className="mt-3 text-muted-foreground">Quality, convenience, and affordability — without the trade-offs.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div key={p.title} className="group relative rounded-3xl border bg-card p-7 shadow-card hover:-translate-y-1 transition-transform">
              <div className={`h-12 w-12 rounded-2xl grid place-items-center ${p.color}`}>
                <p.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold">{p.title}</h3>
              <p className="mt-3 text-foreground/70 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-gradient-to-b from-brand-soft/40 to-background border-y border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.22em] text-brand font-semibold mb-3">How it works</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">Three steps. No friction.</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-6 relative">
            {/* dotted connector */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] border-t-2 border-dashed border-brand/30" />
            {steps.map((s) => (
              <div key={s.n} className="relative rounded-3xl bg-card border p-7 shadow-card text-center">
                <div className="mx-auto h-20 w-20 rounded-full bg-brand text-brand-foreground grid place-items-center shadow-soft relative">
                  <s.icon className="h-8 w-8" />
                  <span className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-card border-2 border-brand text-brand text-xs font-bold grid place-items-center">
                    {s.n}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-3 text-foreground/70 text-sm leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-brand font-semibold mb-3">Services</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">We treat over 100 conditions</h2>
          </div>
          <Link to="/services" className="inline-flex items-center gap-2 text-brand font-semibold hover:gap-3 transition-all">
            View all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <Link
              key={s.title}
              to="/services/$category"
              params={{ category: s.slug }}
              className="group rounded-2xl border bg-card p-6 shadow-card hover:-translate-y-1 transition-transform"
            >
              <div className={`h-14 w-14 rounded-2xl grid place-items-center ${s.color}`}>
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-foreground/70">{s.body}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section className="bg-gradient-to-b from-background to-brand-soft/30 border-t border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.22em] text-brand font-semibold mb-3">Patient reviews</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">What our patients are saying</h2>
            <div className="mt-4 inline-flex items-center gap-3 rounded-full bg-card border px-4 py-2 shadow-card">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-sun text-sun" />
                ))}
              </div>
              <span className="text-sm font-medium">5.0 · 78+ verified reviews on Tebra</span>
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <figure key={i} className="rounded-3xl bg-card border p-7 shadow-card flex flex-col">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-sun text-sun" />
                  ))}
                </div>
                <blockquote className="mt-4 font-display text-lg italic text-foreground/90 flex-1">
                  "{r.quote}"
                </blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold">{r.name}</span>
                  <span className="text-muted-foreground"> · {r.cond}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="https://www.tebra.com/care/practice/telemedkiosk-117578"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border bg-card px-5 h-11 text-sm font-semibold hover:bg-secondary transition"
            >
              See all reviews on Tebra <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="https://www.google.com/search?q=telemedkiosk+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border bg-card px-5 h-11 text-sm font-semibold hover:bg-secondary transition"
            >
              See Google reviews <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy text-white p-10 md:p-16">
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-teal/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-brand/40 blur-3xl" />
          <div className="relative max-w-3xl">
            <p className="text-xs uppercase tracking-[0.22em] text-teal font-semibold mb-3">Ready when you are</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">Ready to see a clinician today?</h2>
            <p className="mt-4 text-white/80 text-lg">
              Available 24 hours a day, 7 days a week, 365 days a year — including holidays. $45 flat. No insurance required. No waiting room.
            </p>
            <div className="mt-7">
              <BookNowButton size="lg" label="Book Your Appointment" />
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
