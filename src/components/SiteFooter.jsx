import { Link } from "@tanstack/react-router";
import { Youtube, Twitch, Instagram, MessageCircle } from "lucide-react";

const SOCIALS = [
  { label: "YouTube", href: "https://www.youtube.com/@FuturaSims", Icon: Youtube },
  { label: "Twitch", href: "https://www.twitch.tv/futurasims", Icon: Twitch },
  { label: "Instagram", href: "https://www.instagram.com/futurasims", Icon: Instagram },
  { label: "Discord", href: "https://discord.gg/futurasims", Icon: MessageCircle },
];

export default function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-border/70 bg-[hsl(var(--ink))]">
      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-heading text-2xl font-semibold uppercase tracking-[0.14em]">
              FuturaSims
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Builds, character creation and story series from a neon-lit corner of the simulation.
              New episodes weekly, live builds most Wednesdays.
            </p>
            <a
              href="mailto:hello@futurasims.com"
              className="mt-6 inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-[hsl(var(--neon-blue))] hover:text-[hsl(var(--neon-pink))]"
            >
              hello@futurasims.com
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="mono-label">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { to: "/schedule", label: "Airing schedule" },
                { to: "/gallery", label: "Gallery" },
                { to: "/downloads", label: "Sweet Treats" },
                { to: "/news", label: "News" },
              ].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-muted-foreground transition-colors hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="mono-label">Find me</p>
            <ul className="mt-5 space-y-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Icon className="h-3.5 w-3.5 text-[hsl(var(--neon-violet))] transition-colors group-hover:text-[hsl(var(--neon-pink))]" aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border/60 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="mono-label">© 2026 FuturaSims — fan-made, not affiliated with the game's publisher</p>
          <p className="mono-label">Built for the community</p>
        </div>
      </div>
    </footer>
  );
}