import { Check } from "lucide-react";

const items = [
  "Board-certified clinicians",
  "HIPAA-compliant",
  "Available 24/7/365",
  "No insurance required",
  "Prescriptions to your pharmacy",
];

export function TrustBar() {
  return (
    <div className="rounded-2xl border bg-card/70 backdrop-blur px-4 sm:px-6 py-4 shadow-card">
      <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        {items.map((t) => (
          <li key={t} className="flex items-center gap-2 text-sm">
            <span className="h-5 w-5 grid place-items-center rounded-full bg-teal/15 text-teal">
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            <span className="text-foreground/80 font-medium">{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
