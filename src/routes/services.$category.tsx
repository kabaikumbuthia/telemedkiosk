import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";
import { BookNowButton } from "@/components/BookNowButton";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  ShieldCheck,
  CreditCard,
  Wind,
  Droplets,
  HeartPulse,
  Brain,
  Flower2,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface CategoryData {
  slug: string;
  title: string;
  tagline: string;
  intro: string;
  icon: LucideIcon;
  gradient: string;
  badge: string;
  conditions: string[];
  symptoms: string[];
}

const CATEGORIES: Record<string, CategoryData> = {
  "upper-respiratory": {
    slug: "upper-respiratory",
    title: "Upper Respiratory",
    tagline: "Eyes, ears, nose, mouth & throat",
    intro:
      "From sinus infections to sore throats and pink eye, our board-certified clinicians diagnose and treat the most common upper respiratory conditions — and send your prescription directly to your pharmacy when appropriate.",
    icon: Wind,
    gradient: "from-brand-soft via-teal/15 to-mint/30",
    badge: "text-brand bg-brand-soft",
    conditions: [
      "Pink Eye / Conjunctivitis",
      "Stye (Hordeolum) / Chalazion",
      "Common Cold",
      "Sinus Infection / Sinusitis",
      "Allergic Rhinitis",
      "Sore Throat / Pharyngitis",
      "Laryngitis / Inflamed Voice Box",
      "Tonsillitis",
      "Lymphangitis / Inflamed Lymph Nodes",
      "Oral Thrush",
      "Ear Infections (Otitis Media & Externa)",
      "Nosebleeds / Epistaxis",
      "Vertigo",
      "Mononucleosis (Mono)",
    ],
    symptoms: ["Congestion", "Sore throat", "Cough", "Ear pain", "Red or itchy eyes", "Headache or facial pressure"],
  },
  "uti-urological": {
    slug: "uti-urological",
    title: "UTI & Urological",
    tagline: "Urinary, kidney & prostate care",
    intro:
      "Painful urination shouldn't wait. Our clinicians evaluate UTIs, kidney infections, and other urological concerns same-day, and can prescribe antibiotics or refer for imaging when needed.",
    icon: Droplets,
    gradient: "from-teal/20 via-brand-soft to-mint/20",
    badge: "text-teal bg-teal/10",
    conditions: [
      "Urinary Tract Infection (UTI)",
      "Urinary Incontinence",
      "Kidney Infection (Pyelonephritis)",
      "Kidney Stones (Urolithiasis)",
      "Benign Prostate Hypertrophy (BPH)",
      "Prostatitis",
      "Testicular / Scrotal Pain and Infections",
      "Male Erectile Disorder",
    ],
    symptoms: ["Burning urination", "Frequent urination", "Pelvic or back pain", "Blood in urine", "Difficulty starting flow"],
  },
  "chronic-conditions": {
    slug: "chronic-conditions",
    title: "Chronic Conditions",
    tagline: "Diabetes, hypertension, thyroid & more",
    intro:
      "Ongoing care made convenient. Manage long-term conditions with regular virtual check-ins, lab interpretation, and prescription refills — without taking time off work.",
    icon: HeartPulse,
    gradient: "from-coral/15 via-sun/20 to-brand-soft",
    badge: "text-coral bg-coral/10",
    conditions: [
      "Diabetes Mellitus (Type 1 & Type 2)",
      "High Blood Pressure / Hypertension",
      "High Cholesterol / Hyperlipidemia",
      "Hypothyroidism",
      "Hyperthyroidism",
      "Low Testosterone",
      "Deep Vein Thrombosis (DVT)",
      "Varicose Veins",
      "Asthma",
      "COPD",
      "Anemia",
    ],
    symptoms: ["Fatigue", "Unexplained weight changes", "Increased thirst", "Shortness of breath", "Elevated readings at home"],
  },
  "mental-health": {
    slug: "mental-health",
    title: "Mental Health",
    tagline: "Anxiety, depression & sleep",
    intro:
      "Talk to a clinician from a private, comfortable space. We provide evaluation, ongoing management, and prescriptions for common mental health conditions — confidentially and judgment-free.",
    icon: Brain,
    gradient: "from-[oklch(0.78_0.14_290)]/20 via-brand-soft to-mint/20",
    badge: "text-[oklch(0.45_0.18_290)] bg-[oklch(0.78_0.14_290)]/15",
    conditions: [
      "Anxiety",
      "Depression",
      "Insomnia",
      "Smoking Cessation",
      "Alcohol Use Disorder / Addiction Support",
    ],
    symptoms: ["Persistent worry", "Low mood or loss of interest", "Poor sleep", "Irritability", "Difficulty concentrating"],
  },
  "womens-health": {
    slug: "womens-health",
    title: "Women's Health",
    tagline: "Discreet, comprehensive women's care",
    intro:
      "From birth control to menopause, our clinicians offer comprehensive virtual care for women across every life stage — comfortable, private, and convenient.",
    icon: Flower2,
    gradient: "from-coral/15 via-sun/20 to-brand-soft",
    badge: "text-coral bg-coral/15",
    conditions: [
      "Dysmenorrhea / Painful Cramping",
      "Vulvovaginitis / Yeast Infections",
      "Bacterial Vaginosis",
      "Vaginal Dryness / Atrophic Vaginitis",
      "Birth Control / Contraception Management",
      "Premenstrual Dysphoric Disorder (PMDD)",
      "Polycystic Ovarian Syndrome (PCOS)",
      "Pap & Mammography Screening Counseling",
      "Post-Menopausal Syndrome",
      "Osteoporosis and Osteopenia",
    ],
    symptoms: ["Irregular cycles", "Painful periods", "Itching or discharge", "Hot flashes", "Contraception questions"],
  },
  "skin-conditions": {
    slug: "skin-conditions",
    title: "Skin Conditions",
    tagline: "Dermatology, rashes & infections",
    intro:
      "Snap a photo, hop on a video call, and get a treatment plan. We diagnose and treat dozens of common skin conditions virtually — often in a single visit.",
    icon: Sparkles,
    gradient: "from-sun/25 via-coral/10 to-brand-soft",
    badge: "text-[oklch(0.5_0.18_50)] bg-sun/25",
    conditions: [
      "Acne",
      "Shingles",
      "Bacterial Skin Infections / Cellulitis / Boils",
      "Fungal Skin Infections / Tinea Infections",
      "Nail Fungus (Onychomycosis)",
      "Eczema / Atopic Dermatitis",
      "Contact Dermatitis (e.g. Poison Ivy)",
      "Psoriasis",
      "Scabies",
      "Lyme Disease",
      "Lice (Pediculosis)",
      "Insect Bites and Stings",
      "Animal Bite / Scratch",
      "Warts",
    ],
    symptoms: ["Rash or redness", "Itchy patches", "Sudden breakouts", "Painful lesions", "Suspicious moles or growths"],
  },
};

export const Route = createFileRoute("/services/$category")({
  loader: ({ params }): CategoryData => {
    const data = CATEGORIES[params.category];
    if (!data) throw notFound();
    return data;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Service category not found" }] };
    return {
      meta: [
        { title: `${loaderData.title} — Telemedkiosk Online Care` },
        {
          name: "description",
          content: `${loaderData.title} virtual care from Telemedkiosk. ${loaderData.intro.slice(0, 140)}`,
        },
        { property: "og:title", content: `${loaderData.title} — Telemedkiosk` },
        { property: "og:description", content: loaderData.tagline },
      ],
    };
  },
  notFoundComponent: () => (
    <PageLayout>
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-4xl font-bold">Category not found</h1>
        <p className="mt-3 text-muted-foreground">We couldn't find that service category.</p>
        <Link to="/services" className="mt-6 inline-flex items-center gap-2 text-brand font-semibold">
          <ArrowLeft className="h-4 w-4" /> Back to all services
        </Link>
      </div>
    </PageLayout>
  ),
  errorComponent: ({ error }) => (
    <PageLayout>
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl font-bold">Something went wrong</h1>
        <p className="mt-3 text-muted-foreground">{error.message}</p>
      </div>
    </PageLayout>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const data = Route.useLoaderData() as CategoryData;
  const Icon = data.icon;

  return (
    <PageLayout>
      {/* HEADER */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${data.gradient} border-b border-border/60`}>
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground/70 hover:text-brand transition"
          >
            <ArrowLeft className="h-4 w-4" /> All services
          </Link>
          <div className="mt-6 grid lg:grid-cols-[1fr_auto] items-end gap-8">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-brand font-semibold">{data.tagline}</p>
              <div className="mt-4 flex items-start gap-5">
                <div className={`hidden sm:grid h-20 w-20 rounded-3xl place-items-center shadow-card ${data.badge}`}>
                  <Icon className="h-10 w-10" />
                </div>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                  {data.title}
                </h1>
              </div>
              <p className="mt-6 text-lg text-foreground/75 max-w-2xl">{data.intro}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <BookNowButton size="lg" label="Book Your Appointment — $45 Flat" />
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 h-14 px-5 rounded-full border bg-card hover:bg-secondary font-semibold text-sm transition"
                >
                  Ask a question first
                </Link>
              </div>
            </div>
          </div>

          {/* Quick facts */}
          <div className="mt-10 grid sm:grid-cols-3 gap-3">
            {[
              { icon: CreditCard, label: "$45 flat consultation" },
              { icon: Clock, label: "Available 24/7/365" },
              { icon: ShieldCheck, label: "Board-certified clinicians" },
            ].map((f) => (
              <div key={f.label} className="flex items-center gap-3 rounded-2xl border bg-card/80 backdrop-blur p-4">
                <div className="h-9 w-9 rounded-xl bg-brand-soft text-brand grid place-items-center">
                  <f.icon className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SYMPTOMS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10">
          <div className="rounded-3xl border bg-card p-8 shadow-card">
            <p className="text-xs uppercase tracking-[0.22em] text-brand font-semibold">Conditions we treat</p>
            <h2 className="mt-2 font-display text-3xl font-bold">Comprehensive {data.title.toLowerCase()} care</h2>
            <ul className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-3">
              {data.conditions.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm">
                  <span className={`mt-0.5 h-5 w-5 rounded-full grid place-items-center shrink-0 ${data.badge}`}>
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-foreground/80">{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-3xl border bg-card p-8 shadow-card h-fit">
            <p className="text-xs uppercase tracking-[0.22em] text-coral font-semibold">Common symptoms</p>
            <h3 className="mt-2 font-display text-2xl font-bold">When to book a visit</h3>
            <ul className="mt-5 space-y-2.5">
              {data.symptoms.map((s) => (
                <li key={s} className="flex items-center gap-3 text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-7 rounded-2xl bg-brand-soft/60 p-5 border border-brand/15">
              <p className="text-sm leading-relaxed">
                Not sure if your condition fits here?{" "}
                <Link to="/contact" className="font-semibold text-brand hover:underline">
                  Contact us
                </Link>{" "}
                — if it's non-emergency and can be assessed virtually, we can likely help.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* OTHER CATEGORIES */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-16">
        <p className="text-xs uppercase tracking-[0.22em] text-brand font-semibold mb-4">Other categories</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.values(CATEGORIES)
            .filter((c) => c.slug !== data.slug)
            .map((c) => {
              const CI = c.icon;
              return (
                <Link
                  key={c.slug}
                  to="/services/$category"
                  params={{ category: c.slug }}
                  className="group rounded-2xl border bg-card p-5 shadow-card hover:-translate-y-1 transition-transform flex items-center gap-4"
                >
                  <div className={`h-12 w-12 rounded-2xl grid place-items-center ${c.badge}`}>
                    <CI className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <p className="font-display font-bold">{c.title}</p>
                    <p className="text-xs text-muted-foreground">{c.tagline}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-brand group-hover:translate-x-0.5 transition" />
                </Link>
              );
            })}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-[2rem] bg-navy text-white p-10 md:p-14 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Ready to talk to a clinician about {data.title.toLowerCase()}?
          </h2>
          <p className="mt-3 text-white/80">$45 flat. No insurance required. Available 24/7/365.</p>
          <div className="mt-7 flex justify-center">
            <BookNowButton size="lg" label="Book Your Appointment" />
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
