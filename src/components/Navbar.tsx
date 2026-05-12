import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { BookNowButton } from "./BookNowButton";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/our-team", label: "Our Team" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Logo />
          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-brand bg-brand-soft" }}
                inactiveProps={{ className: "text-foreground/75 hover:text-foreground hover:bg-secondary" }}
                className="px-3 py-2 rounded-full text-sm font-medium transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:block">
            <BookNowButton size="sm" />
          </div>
          <button
            className="lg:hidden p-2 rounded-md hover:bg-secondary"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {open && (
          <div className="lg:hidden pb-4 pt-2 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                onClick={() => setOpen(false)}
                activeProps={{ className: "text-brand bg-brand-soft" }}
                inactiveProps={{ className: "text-foreground/80 hover:bg-secondary" }}
                className="px-4 py-3 rounded-xl text-sm font-medium"
              >
                {l.label}
              </Link>
            ))}
            <div className="px-4 pt-2">
              <BookNowButton />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
