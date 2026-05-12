import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, PageHeader } from "@/components/PageLayout";
import { BookNowButton } from "@/components/BookNowButton";
import { Eye, Wind, Brain, Sparkles, Soup, Droplets, Flower2, Stethoscope, Bone, HeartPulse, Activity, Droplet, Plus } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Conditions We Treat | Telemedkiosk Online Telehealth" },
      { name: "description", content: "Telemedkiosk treats 100+ conditions including UTIs, sinus infections, high blood pressure, anxiety, diabetes, and more. $45 flat | Available 24/7 | Board-certified clinicians." },
      { property: "og:title", content: "Conditions We Treat — Telemedkiosk" },
      { property: "og:description", content: "100+ conditions across 13 specialties. $45 flat, 24/7." },
    ],
  }),
  component: ServicesPage,
});

interface Category {
  title: string;
  icon: LucideIcon;
  color: string;
  items: string[];
}

const categories: Category[] = [
  {
    title: "Eye, Ear, Nose, Mouth & Throat",
    icon: Eye,
    color: "from-brand-soft to-teal/10 text-brand",
    items: [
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
      "Mononucleosis (Mono) / Kissing Disease",
    ],
  },
  {
    title: "Respiratory Disorders",
    icon: Wind,
    color: "from-teal/15 to-brand-soft text-teal",
    items: [
      "Asthma",
      "Bronchitis",
      "Pneumonia",
      "Chronic Obstructive Pulmonary Disease (COPD)",
      "Emphysema",
      "COVID-19",
      "Influenza (Flu)",
      "Tuberculosis (TB)",
      "Pulmonary Fibrosis",
      "Cystic Fibrosis",
      "Respiratory Syncytial Virus (RSV) Infection",
    ],
  },
  {
    title: "Neurological Disorders",
    icon: Brain,
    color: "from-[oklch(0.78_0.14_290)]/15 to-brand-soft text-[oklch(0.45_0.18_290)]",
    items: [
      "Migraine Headaches",
      "Cluster Headaches",
      "Tension Headaches",
      "Temporal Arteritis / Giant Cell Arteritis",
      "Facial Paralysis / Bell's Palsy",
      "Vertigo",
    ],
  },
  {
    title: "Dermatology / Skin Conditions",
    icon: Sparkles,
    color: "from-sun/20 to-coral/10 text-[oklch(0.5_0.18_50)]",
    items: [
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
  },
  {
    title: "Gastrointestinal Disorders",
    icon: Soup,
    color: "from-coral/10 to-sun/20 text-coral",
    items: [
      "Abdominal Pain",
      "Acid Reflux / GERD",
      "Peptic Ulcers",
      "H. Pylori (Helicobacter Pylori)",
      "Constipation",
      "Diarrhea",
      "Nausea and Vomiting",
      "Food Poisoning",
      "Irritable Bowel Syndrome (IBS)",
      "Hemorrhoids",
    ],
  },
  {
    title: "Urological Disorders",
    icon: Droplets,
    color: "from-brand-soft to-teal/15 text-brand",
    items: [
      "Urinary Tract Infection (UTI)",
      "Urinary Incontinence",
      "Kidney Infection (Pyelonephritis)",
      "Kidney Stones (Urolithiasis)",
      "Benign Prostate Hypertrophy (BPH)",
      "Prostatitis",
      "Testicular / Scrotal Pain and Infections",
      "Male Erectile Disorder",
    ],
  },
  {
    title: "Women's Health",
    icon: Flower2,
    color: "from-coral/15 to-sun/20 text-coral",
    items: [
      "Dysmenorrhea / Painful Cramping",
      "Vulvovaginitis / Yeast Infections",
      "Bacterial Vaginosis",
      "Vaginal Dryness / Atrophic Vaginitis",
      "Birth Control / Contraception Management",
      "Premenstrual Dysphoric Disorder (PMDD)",
      "Polycystic Ovarian Syndrome (PCOS)",
      "Pap Smear & Mammography Screening Counseling",
      "Post-Menopausal Syndrome",
      "Osteoporosis and Osteopenia",
    ],
  },
  {
    title: "Psychiatric & Mental Health",
    icon: Brain,
    color: "from-mint/20 to-teal/15 text-teal",
    items: ["Anxiety", "Depression", "Insomnia", "Smoking Cessation", "Alcohol Use Disorder / Addiction Support"],
  },
  {
    title: "Orthopedic Conditions",
    icon: Bone,
    color: "from-secondary to-brand-soft text-foreground",
    items: ["Gout", "Joint and Muscle Pain / Spasms", "Osteoarthritis", "Osteoporosis", "Sprains and Strains", "Bursitis", "Back Pain"],
  },
  {
    title: "Cardiovascular Disorders",
    icon: HeartPulse,
    color: "from-coral/15 to-brand-soft text-coral",
    items: [
      "High Blood Pressure / Hypertension",
      "High Cholesterol / Hyperlipidemia",
      "Deep Vein Thrombosis (DVT) / Blood Clot",
      "Varicose Veins",
    ],
  },
  {
    title: "Endocrine Disorders",
    icon: Activity,
    color: "from-mint/20 to-brand-soft text-[oklch(0.45_0.13_155)]",
    items: ["Diabetes Mellitus (Type 1 & Type 2)", "Hypothyroidism", "Hyperthyroidism", "Low Testosterone", "Hyperandrogenism / Excessive Testosterone in Women"],
  },
  {
    title: "Hematological Disorders",
    icon: Droplet,
    color: "from-coral/15 to-brand-soft text-coral",
    items: ["Anemia"],
  },
  {
    title: "Additional Services",
    icon: Plus,
    color: "from-brand-soft to-mint/20 text-brand",
    items: [
      "Emergency Medication Refill",
      "Lab Results Interpretation",
      "Weight Loss Counseling",
      "Preventative Screening Counseling",
      "Immunization Counseling",
      "Pre-Travel Counseling and Prophylactic Treatment",
    ],
  },
];

function ServicesPage() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="Services"
        title="Conditions We Treat"
        subtitle="Telemedkiosk treats over 100 conditions across 13 specialties. If your condition is not listed, contact us — if it is non-emergency and can be assessed virtually, we can likely help."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        <div className="rounded-2xl border bg-card shadow-card px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-x-6 gap-y-2 items-center">
            <span className="font-display text-xl font-bold text-brand">$45</span>
            <span className="text-sm text-muted-foreground">per consultation</span>
            <span className="h-4 w-px bg-border" />
            <span className="text-sm">No insurance required</span>
            <span className="h-4 w-px bg-border" />
            <span className="text-sm flex items-center gap-2"><Stethoscope className="h-4 w-4 text-teal" /> Available 24/7</span>
          </div>
          <BookNowButton size="sm" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <div key={cat.title} className="rounded-3xl border bg-card p-7 shadow-card">
              <div className="flex items-center gap-4">
                <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${cat.color} grid place-items-center`}>
                  <cat.icon className="h-7 w-7" />
                </div>
                <h2 className="font-display text-xl font-bold">{cat.title}</h2>
              </div>
              <ul className="mt-5 grid sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-foreground/75">
                {cat.items.map((i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-brand mt-1.5 h-1 w-1 rounded-full bg-brand shrink-0" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-[2rem] bg-navy text-white p-10 md:p-14 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold">Don't see your condition?</h2>
          <p className="mt-3 text-white/80">If it's non-emergency and can be assessed virtually, we can likely help.</p>
          <div className="mt-7 flex justify-center">
            <BookNowButton size="lg" />
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
