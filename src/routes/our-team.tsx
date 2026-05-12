import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, PageHeader } from "@/components/PageLayout";
import { Star, MapPin, Mail, ArrowRight, BadgeCheck } from "lucide-react";
import anthony from "@/assets/team-anthony.jpg";
import victoria from "@/assets/team-victoria.jpg";

export const Route = createFileRoute("/our-team")({
  head: () => ({
    meta: [
      { title: "Our Team | Board-Certified Clinicians at Telemedkiosk" },
      { name: "description", content: "Meet the board-certified, fully licensed clinicians at Telemedkiosk. Every provider is independently verified — not an AI, not a chatbot." },
      { property: "og:title", content: "Meet Our Clinical Team" },
      { property: "og:description", content: "Board-certified, fully licensed clinicians — verified, real, and ready." },
    ],
  }),
  component: TeamPage,
});

const team = [
  {
    name: "Anthony Ndua, APRN",
    title: "Board-Certified Nurse Practitioner",
    photo: anthony,
    location: "Richmond, TX 77406",
    specialties: ["Primary Care", "Chronic Disease Management", "Acute Illness", "Preventative Health"],
    bio: "Anthony Ndua is a board-certified Advanced Practice Registered Nurse with extensive experience in primary care and telehealth. He is committed to delivering personalized, high-quality care to every patient — accessible from anywhere, at any time.",
    tebra: "https://www.tebra.com/care/provider/anthony-ndua-aprn-1043765969",
  },
  {
    name: "Victoria Henderson, FNP",
    title: "Board-Certified Family Nurse Practitioner",
    photo: victoria,
    location: "Aurora, CO 80013",
    specialties: ["Primary Care", "Chronic Disease Management", "Acute Illness", "Preventative Health"],
    bio: "Victoria Henderson, FNP is a board-certified Advanced Practice Registered Nurse with extensive experience in primary care and telehealth. She is committed to delivering personalized, high-quality care to every patient — accessible from anywhere, at any time.",
    tebra: "https://www.tebra.com/care/provider/victoria-henderson-fnp-1285163170",
  },
];

function TeamPage() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="Our Team"
        title="Meet Our Clinical Team"
        subtitle="Every Telemedkiosk clinician is board-certified, fully licensed, and independently verified. When you book a consultation, you are connecting with a real, credentialed professional — not an AI, not a chatbot."
      />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {team.map((p) => (
            <article key={p.name} className="rounded-3xl border bg-card shadow-card overflow-hidden flex flex-col">
              <div className="relative aspect-[5/4] overflow-hidden bg-brand-soft">
                <img src={p.photo} alt={p.name} width={768} height={614} loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-card/95 backdrop-blur px-3 py-1.5 text-xs font-semibold shadow-card">
                  <BadgeCheck className="h-4 w-4 text-teal" /> Board-Certified
                </div>
              </div>
              <div className="p-7 flex flex-col flex-1">
                <h2 className="font-display text-2xl font-bold">{p.name}</h2>
                <p className="text-sm text-brand font-semibold mt-1">{p.title}</p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" /> {p.location}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.specialties.map((s) => (
                    <span key={s} className="rounded-full bg-brand-soft text-brand text-xs font-medium px-3 py-1">
                      {s}
                    </span>
                  ))}
                </div>
                <p className="mt-5 text-sm text-foreground/75 leading-relaxed">{p.bio}</p>
                <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-3 border-t mt-6">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-sun text-sun" />
                      ))}
                    </div>
                    <span className="text-sm font-medium">5.0 · 78+ reviews</span>
                  </div>
                  <a
                    href={p.tebra}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all"
                  >
                    View on Tebra <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-[2rem] border-2 border-dashed border-brand/30 bg-brand-soft/30 p-10 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold">Join our growing clinical team</h2>
          <p className="mt-3 text-foreground/75 max-w-2xl mx-auto">
            We are actively expanding our panel of clinicians. If you are a licensed APRN, PA, or
            physician interested in flexible telehealth practice, we want to hear from you.
          </p>
          <a
            href="mailto:info@telemedkiosk.com"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand text-brand-foreground font-semibold h-12 px-6 shadow-soft hover:-translate-y-0.5 transition"
          >
            <Mail className="h-4 w-4" /> Send your CV to info@telemedkiosk.com
          </a>
        </div>
      </section>
    </PageLayout>
  );
}
