import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, ShieldCheck } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-gradient-to-b from-background to-brand-soft/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 font-display italic text-foreground/80">
              "Premier Healthcare for Busy Humans"
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              $45 per consultation · Available 24/7/365
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-card border px-3 py-1.5 text-xs font-medium">
              <ShieldCheck className="h-4 w-4 text-teal" /> HIPAA Compliant
            </div>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold mb-3">Navigate</h4>
            <ul className="space-y-2 text-sm">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About Us" },
                { to: "/services", label: "Services" },
                { to: "/how-it-works", label: "How It Works" },
                { to: "/our-team", label: "Our Team" },
                { to: "/faq", label: "FAQ" },
                { to: "/contact", label: "Contact Us" },
                { to: "/terms", label: "Terms and Conditions" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-foreground/70 hover:text-brand transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold mb-3">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-foreground/75">
                <Mail className="h-4 w-4 text-brand" />
                <a href="mailto:info@telemedkiosk.com" className="hover:text-brand">info@telemedkiosk.com</a>
              </li>
              <li className="flex items-center gap-2 text-foreground/75">
                <Phone className="h-4 w-4 text-brand" />
                <a href="tel:+18665710082" className="hover:text-brand">+1 (866) 571-0082</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold mb-3">Follow</h4>
            <div className="flex gap-3">
              {[
                { href: "https://www.facebook.com/telemedkiosk", Icon: Facebook, label: "Facebook" },
                { href: "https://www.instagram.com/telemedkiosk/", Icon: Instagram, label: "Instagram" },
                { href: "https://www.linkedin.com/company/telemedkiosk/", Icon: Linkedin, label: "LinkedIn" },
                { href: "https://x.com/telemedkiosk", Icon: Twitter, label: "X / Twitter" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="h-10 w-10 grid place-items-center rounded-full bg-card border hover:bg-brand hover:text-brand-foreground hover:border-brand transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© 2026 Telemedkiosk. All rights reserved.</p>
          <p>HIPAA Compliant · <Link to="/terms" className="hover:text-brand">Terms and Conditions</Link></p>
        </div>
      </div>
    </footer>
  );
}
