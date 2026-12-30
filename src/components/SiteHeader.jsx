import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Youtube } from "lucide-react";
import { Image } from "@/components/ui/image";
import { BRAND } from "@/lib/brand";

const NAV = [
  { to: "/schedule", label: "Schedule", code: "01" },
  { to: "/gallery", label: "CAS", code: "02" },
  { to: "/builds", label: "Builds", code: "03" },
  //{ to: "/", hash: "interiors", label: "Interiors", code: "04" },
  { to: "/", hash: "challenges", label: "Challenges", code: "04" },
  //{ to: "/news", label: "News", code: "06" },
  { to: "/downloads", label: "Sweet Treats", code: "05" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:h-20 md:px-10">
        <Link to="/" className="group flex items-center gap-3">
          <Image
            src={BRAND.logo}
            alt=""
            aria-hidden="true"
            className="h-4 w-9 object-contain md:h-[18px] md:w-10"
            fittingType="fit"
          />
          <span className="font-heading text-sm font-semibold uppercase tracking-[0.16em] md:text-base">
            FuturaSims
          </span>
          <span className="mono-label hidden xl:block">/ virtual architecture</span>
        </Link>

        <nav className="hidden items-center gap-5 md:flex lg:gap-7">
          {NAV.map((item) => (
            <Link
              key={item.to + (item.hash ?? "")}
              to={item.to}
              hash={item.hash}
              activeOptions={{ includeHash: Boolean(item.hash) }}
              className="group flex items-baseline gap-1.5 transition-colors duration-300 hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
              inactiveProps={{ className: "text-muted-foreground" }}
            >
              <span className="font-mono text-[10px] text-[hsl(var(--neon-blue))]">{item.code}</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em]">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://www.youtube.com/@FuturaSims"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full border border-[hsl(var(--neon-violet))]/45 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground transition-all duration-300 hover:border-[hsl(var(--neon-pink))] hover:shadow-[0_0_30px_-12px_hsl(var(--neon-pink))] md:flex"
          >
            <Youtube className="h-3.5 w-3.5" aria-hidden="true" />
            Watch live
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border/70 bg-background/95 px-5 py-4 md:hidden">
          <nav className="flex flex-col">
            {NAV.map((item) => (
              <Link
                key={item.to + (item.hash ?? "")}
                to={item.to}
                hash={item.hash}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-3 border-b border-border/50 py-3.5 last:border-0"
              >
                <span className="font-mono text-[10px] text-[hsl(var(--neon-blue))]">{item.code}</span>
                <span className="font-heading text-lg">{item.label}</span>
              </Link>
            ))}
          </nav>
          <a
            href="https://www.youtube.com/@FuturaSims"
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[hsl(var(--neon-violet))] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-primary-foreground"
          >
            <Youtube className="h-3.5 w-3.5" aria-hidden="true" />
            Watch live
          </a>
        </div>
      )}
    </header>
  );
}