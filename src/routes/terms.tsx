import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, PageHeader } from "@/components/PageLayout";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions | Telemedkiosk" },
      { name: "description", content: "Terms and conditions of using Telemedkiosk telehealth services." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <PageLayout>
      <PageHeader eyebrow="Legal" title="Terms and Conditions" subtitle="Last updated: 2026" />
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 prose prose-lg max-w-none">
        <p className="text-foreground/80">
          By using Telemedkiosk you agree to our terms of service. Telemedkiosk provides
          non-emergency telehealth consultations only and is not a substitute for emergency care.
          For life-threatening emergencies, call 911 or go to the nearest emergency room.
        </p>
        <h2 className="font-display text-2xl font-bold mt-8">Pricing</h2>
        <p className="text-foreground/80">$45 per consultation. No insurance required. All major credit and debit cards accepted.</p>
        <h2 className="font-display text-2xl font-bold mt-8">Privacy</h2>
        <p className="text-foreground/80">Telemedkiosk is fully HIPAA-compliant. Your protected health information is encrypted and never shared without explicit consent.</p>
        <h2 className="font-display text-2xl font-bold mt-8">Prescriptions</h2>
        <p className="text-foreground/80">Prescriptions are at the clinician's discretion. We do not prescribe DEA-controlled substances or medications with high potential for abuse.</p>
        <h2 className="font-display text-2xl font-bold mt-8">Contact</h2>
        <p className="text-foreground/80">Questions? Email info@telemedkiosk.com or call +1 (866) 571-0082.</p>
      </section>
    </PageLayout>
  );
}
