import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, PageHeader } from "@/components/PageLayout";
import { BookNowButton } from "@/components/BookNowButton";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Frequently Asked Questions | Telemedkiosk Telehealth" },
      { name: "description", content: "Common questions about Telemedkiosk: how it works, cost, privacy, prescriptions, hearing-impaired access, and which conditions we treat. $45 | No insurance | 24/7." },
      { property: "og:title", content: "FAQ — Telemedkiosk" },
      { property: "og:description", content: "Answers about cost, privacy, prescriptions, and more." },
    ],
  }),
  component: FAQPage,
});

const faqs: { q: string; a: string }[] = [
  { q: "What is Telemedkiosk?", a: "Telemedkiosk gives you access to a board-certified clinician via phone or video, 24/7/365, from wherever you are. We provide quality, convenient, and affordable non-emergency healthcare for $45 per consultation — no insurance needed." },
  { q: "How much does it cost?", a: "$45.00 per consultation. We accept all major credit and debit cards. There are no hidden fees and no insurance required." },
  { q: "Do you accept insurance?", a: "We currently do not accept insurance. Our $45 flat fee is often lower than a typical insurance copay at urgent care, and there is no claim, no paperwork, and no waiting for reimbursement." },
  { q: "What are your hours?", a: "Telemedkiosk is available 24 hours a day, 7 days a week, 365 days a year — including all holidays. As long as you have internet access, you can book and complete a consultation from anywhere." },
  { q: "Is Telemedkiosk appropriate for all conditions?", a: "Telemedkiosk is designed for non-emergency medical conditions only. We can often substitute for a doctor's office, urgent care, or ER visit for common conditions. We are not a replacement for your primary care doctor. For life-threatening emergencies, call 911 or go to your nearest emergency room immediately." },
  { q: "Is my information private and secure?", a: "Yes. Telemedkiosk is fully HIPAA-compliant. Your personal health information is encrypted, protected, and never shared without your consent. Our platform meets all federal requirements for telehealth privacy and security." },
  { q: "Can I get a prescription?", a: "Prescriptions are at the clinician's discretion based on your assessment. If appropriate, your prescription is sent electronically to your preferred pharmacy for same-day pickup in most cases. Telemedkiosk clinicians do not prescribe DEA-controlled substances or medications with high abuse potential." },
  { q: "Can hearing-impaired patients use Telemedkiosk?", a: 'Yes. When booking, select the "hearing impaired" option. Your clinician will communicate with you via our secure, HIPAA-compliant live chat — similar to a text message conversation.' },
  { q: "Do I need to download an app?", a: "No. All consultations are conducted via a secure link sent to your phone or email. No app download is required. You only need a smartphone, tablet, or computer with internet access." },
  { q: "Which states do you serve?", a: "Currently licensed in Richmond, TX (77406). We are continuously expanding our state coverage as we onboard new clinicians." },
];

function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <PageLayout>
      <PageHeader
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know before booking your first consultation."
      />

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className={`rounded-2xl border bg-card shadow-card overflow-hidden transition-all ${isOpen ? "ring-1 ring-brand/30" : ""}`}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 hover:bg-secondary/50 transition"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg font-semibold">{f.q}</span>
                  <span className={`h-9 w-9 shrink-0 grid place-items-center rounded-full ${isOpen ? "bg-brand text-brand-foreground" : "bg-brand-soft text-brand"} transition`}>
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-foreground/75 leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-3xl bg-navy text-white p-8 text-center">
          <h2 className="font-display text-2xl font-bold">Still have questions?</h2>
          <p className="mt-2 text-white/80">Book a visit or message us on WhatsApp.</p>
          <div className="mt-5 flex justify-center"><BookNowButton size="lg" /></div>
        </div>
      </section>
    </PageLayout>
  );
}
