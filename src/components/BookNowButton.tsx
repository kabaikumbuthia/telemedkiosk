import { ArrowRight, ShieldCheck, ExternalLink, X } from "lucide-react";
import { useEffect, useState } from "react";

interface Props {
  className?: string;
  label?: string;
  size?: "sm" | "md" | "lg";
}

const TEBRA_URL = "https://www.tebra.com/care/practice/telemedkiosk-117578";

export function BookNowButton({ className = "", label = "Book Now — $45", size = "md" }: Props) {
  const [open, setOpen] = useState(false);
  const [counter, setCounter] = useState(0);

  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-5 text-sm",
    lg: "h-14 px-7 text-base",
  };

  useEffect(() => {
    if (!open) return;
    setCounter(3);
    const id = setInterval(() => {
      setCounter((c) => (c > 0 ? c - 1 : 0));
    }, 1000);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      clearInterval(id);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group inline-flex items-center gap-2 rounded-full bg-brand text-brand-foreground font-semibold ${sizes[size]} shadow-soft transition-all hover:shadow-[0_14px_50px_-12px_color-mix(in_oklab,var(--color-brand)_45%,transparent)] hover:-translate-y-0.5 active:translate-y-0 ${className}`}
      >
        {label}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center p-4 bg-navy/60 backdrop-blur-sm animate-in fade-in"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-bridge-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl bg-card border shadow-soft p-7 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute top-4 right-4 h-9 w-9 rounded-full grid place-items-center hover:bg-secondary text-muted-foreground"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="h-12 w-12 rounded-2xl bg-brand-soft text-brand grid place-items-center">
              <ShieldCheck className="h-6 w-6" />
            </div>

            <h2 id="booking-bridge-title" className="mt-4 font-display text-2xl font-bold">
              Booking your appointment
            </h2>
            <p className="mt-2 text-sm text-foreground/75 leading-relaxed">
              You will be redirected to our secure scheduling portal, powered by Tebra.
            </p>

            <div className="mt-5 rounded-2xl border bg-secondary/50 p-4 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Consultation fee</span>
                <span className="font-display text-lg font-bold text-brand">$45 flat</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Insurance</span>
                <span className="font-medium">Not required</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Availability</span>
                <span className="font-medium">24/7/365</span>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex-1 h-12 rounded-full border bg-card hover:bg-secondary text-sm font-semibold transition"
              >
                Cancel
              </button>
              <a
                href={TEBRA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex-1 h-12 inline-flex items-center justify-center gap-2 rounded-full bg-brand text-brand-foreground font-semibold shadow-soft hover:-translate-y-0.5 transition text-sm"
              >
                Continue to Tebra
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <p className="mt-4 text-xs text-muted-foreground text-center">
              {counter > 0 ? `Opening in a new tab in ${counter}…` : "Click 'Continue' to proceed."}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
