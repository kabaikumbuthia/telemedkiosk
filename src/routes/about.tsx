import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, PageHeader } from "@/components/PageLayout";
import { BookNowButton } from "@/components/BookNowButton";
import { Clock, CreditCard, Stethoscope } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Telemedkiosk | Virtual Healthcare for Busy People" },
      { name: "description", content: "Telemedkiosk is a HIPAA-compliant virtual healthcare platform connecting patients with board-certified clinicians 24/7/365 for $45 flat. Learn our story and mission." },
      { property: "og:title", content: "About Telemedkiosk" },
      { property: "og:description", content: "HIPAA-compliant virtual healthcare, board-certified clinicians, 24/7/365 for $45 flat." },
    ],
  }),
  component: AboutPage,
});

const stats = [
  { value: "24/7", label: "Available every hour of every day, including holidays.", icon: Clock },
  { value: "$45 Flat", label: "The full cost of your consultation. No hidden fees. No insurance games.", icon: CreditCard },
  { value: "100+", label: "Conditions treated — from acute illness to chronic management.", icon: Stethoscope },
];

function AboutPage() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="Our Story"
        title={<>Healthcare, rebuilt for <span className="text-gradient-brand">busy humans</span>.</>}
        subtitle="Premier Healthcare for Busy Humans."
      />

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-foreground/80 leading-relaxed">
            Telemedkiosk was built for the person who is too busy to be sick the traditional way.
            The one who cannot take a half-day off work to sit in a waiting room. The parent managing
            a child's ear infection at 10pm on a Sunday. The professional dealing with a UTI during a
            work trip. The chronic condition patient who needs consistent follow-up care but struggles
            to get an appointment.
          </p>

          <h2 className="mt-12 font-display text-3xl font-bold">Our mission</h2>
          <p className="text-foreground/80 leading-relaxed">
            Increase access to quality healthcare by removing the friction. No waiting rooms. No
            insurance paperwork. No surprise bills. Just a board-certified clinician, available
            24/7/365, for $45 flat.
          </p>

          <h2 className="mt-12 font-display text-3xl font-bold">Stringently verified clinicians</h2>
          <p className="text-foreground/80 leading-relaxed">
            Every clinician on the Telemedkiosk platform is fully licensed and stringently verified.
            We uphold the same standards as a traditional practice — with the added requirement that
            every provider is experienced in virtual care delivery. We are adding new providers
            continuously to ensure timely access for our patients.
          </p>

          <h2 className="mt-12 font-display text-3xl font-bold">HIPAA-compliant by design</h2>
          <p className="text-foreground/80 leading-relaxed">
            Telemedkiosk is fully HIPAA-compliant. Your personal health information is encrypted,
            protected, and never shared without your explicit consent. Our platform meets all federal
            requirements for telehealth privacy and security.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((s) => (
            <div key={s.value} className="rounded-3xl border bg-card p-8 shadow-card text-center">
              <div className="mx-auto h-12 w-12 rounded-2xl bg-brand-soft text-brand grid place-items-center">
                <s.icon className="h-6 w-6" />
              </div>
              <p className="mt-5 font-display text-4xl font-bold text-gradient-brand">{s.value}</p>
              <p className="mt-3 text-foreground/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-[2rem] bg-navy text-white p-10 md:p-14 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Ready to experience healthcare the way it should be?
          </h2>
          <p className="mt-3 text-white/80">Book your visit today for $45 — no insurance required.</p>
          <div className="mt-7 flex justify-center">
            <BookNowButton size="lg" label="Book Your Appointment" />
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
