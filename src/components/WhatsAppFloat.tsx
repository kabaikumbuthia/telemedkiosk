import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setPulse(false), 12000);
    return () => clearTimeout(t);
  }, []);

  const phone = "254704365900";
  const text = encodeURIComponent("Hi Telemedkiosk, I have a question before booking.");
  const href = `https://wa.me/${phone}?text=${text}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-72 rounded-2xl bg-card shadow-card border p-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-full bg-[#25D366] grid place-items-center text-white">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">Chat with us</p>
                <p className="text-xs text-muted-foreground">Replies in minutes</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close" className="text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Have a question before booking? Message us on WhatsApp.
          </p>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex w-full justify-center items-center gap-2 rounded-full bg-[#25D366] text-white font-semibold h-10 text-sm hover:brightness-110 transition"
          >
            <MessageCircle className="h-4 w-4" /> Start WhatsApp chat
          </a>
        </div>
      )}
      <button
        onClick={() => { setOpen((o) => !o); setPulse(false); }}
        aria-label="Open WhatsApp chat"
        className={`relative h-14 w-14 rounded-full bg-[#25D366] grid place-items-center text-white shadow-soft transition-transform hover:scale-105 ${pulse ? "animate-float-pop" : ""}`}
      >
        <span className={`absolute inset-0 rounded-full ${pulse ? "animate-pulse-ring" : ""}`} />
        <MessageCircle className="h-7 w-7 relative" />
      </button>
    </div>
  );
}
