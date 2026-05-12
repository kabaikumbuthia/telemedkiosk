import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, PageHeader } from "@/components/PageLayout";
import { BookNowButton } from "@/components/BookNowButton";
import { Calendar, Video, ClipboardCheck, Smartphone, MessageSquare, Pill, CreditCard } from "lucide-react";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How Telemedkiosk Works | 3-Step Telehealth Consultation" },
      { name: "description", content: "Booking a telehealth visit is simple. Book online, connect via phone or video, receive your treatment plan. No app. No waiting room. Available 24/7 for $45." },
      { property: "og:title", content: "How Telemedkiosk Works" },
      { property: "og:description", content: "Three steps — book, connect, get your plan. No app required." },
    ],
  }),
  component: HowItWorksPage,
});

const steps = [
  {
    n: "01",
    title: "Book Your Appointment",
    icon: Calendar,
    body: 'Click "Book Your Appointment" to self-schedule your consultation. You will immediately receive a confirmation by email and text containing your access link, consent forms, and intake forms. Complete the forms before your appointment. Appointment reminders are sent automatically. You can join the consultation up to 15 minutes early — no app download required.',
  },
  {
    n: "02",
    title: "Connect with Your Clinician",
    icon: Video,
    body: "At your scheduled time, click the access link from your email or text. Connect with a board-certified clinician from anywhere, using your mobile phone or computer. Your clinician will review your intake forms, discuss your symptoms, and assess your condition during a private, HIPAA-compliant video or phone consultation.",
  },
  {
    n: "03",
    title: "Receive Your Treatment Plan",
    icon: ClipboardCheck,
    body: "Your personalized treatment plan is provided at the end of the consultation. If your clinician determines that a prescription is appropriate, it will be sent electronically to your preferred pharmacy — available for pickup the same day in most cases. Note: Telemedkiosk clinicians do not prescribe controlled substances.",
  },
];

const notes = [
  { icon: Smartphone, title: "No app required", body: "All consultations are accessible via a simple link. Nothing to download." },
  { icon: MessageSquare, title: "Hearing impaired", body: 'Select the "hearing impaired" option when booking. Your clinician will communicate via our secure HIPAA-compliant live chat — similar to texting.' },
  { icon: Pill, title: "Prescriptions", body: "Prescriptions are at the clinician's discretion. We do not prescribe DEA-controlled substances or medications with high potential for abuse." },
  { icon: CreditCard, title: "Pricing", body: "$45 per consultation. We accept all major credit and debit cards. We currently do not accept insurance." },
];

function HowItWorksPage() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="How it works"
        title="How Telemedkiosk Works"
        subtitle="Three simple steps. No app. No waiting room. No insurance required."
      />

      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-8">
          {steps.map((s, idx) => (
            <div key={s.n} className="relative grid md:grid-cols-[auto_1fr] gap-6 md:gap-10 rounded-3xl border bg-card p-7 md:p-10 shadow-card">
              <div className="flex md:flex-col items-center md:items-start gap-4">
                <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-brand to-teal text-white grid place-items-center shadow-soft">
                  <s.icon className="h-9 w-9" />
                </div>
                <div className="text-7xl font-display font-bold text-brand-soft md:mt-2">{s.n}</div>
              </div>
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-bold">{s.title}</h2>
                <p className="mt-4 text-foreground/75 leading-relaxed">{s.body}</p>
              </div>
              {idx < steps.length - 1 && (
                <div className="absolute left-1/2 -bottom-6 -translate-x-1/2 h-10 w-px bg-brand/30" />
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-12">
        <h2 className="font-display text-2xl font-bold mb-6">Important notes</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {notes.map((n) => (
            <div key={n.title} className="rounded-2xl border bg-brand-soft/40 p-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-card text-brand grid place-items-center">
                  <n.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold">{n.title}</h3>
              </div>
              <p className="mt-3 text-sm text-foreground/75">{n.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-[2rem] bg-navy text-white p-10 md:p-14 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold">Ready in 2 minutes.</h2>
          <p className="mt-3 text-white/80">Self-schedule your $45 consultation now.</p>
          <div className="mt-7 flex justify-center">
            <BookNowButton size="lg" />
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
