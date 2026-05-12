import logo from "@/assets/logo.png";
import { Link } from "@tanstack/react-router";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <img
        src={logo}
        alt="Telemedkiosk"
        className="h-10 w-10 rounded-xl object-cover ring-1 ring-border group-hover:scale-105 transition-transform"
        width={40}
        height={40}
      />
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg font-bold tracking-tight">Telemedkiosk</span>
          <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Healthcare for busy humans
          </span>
        </div>
      )}
    </Link>
  );
}
