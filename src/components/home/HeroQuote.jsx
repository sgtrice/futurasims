import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import useParallax from "@/hooks/useParallax";
import { BunnySticker, LlamaSticker } from "@/components/stickers/Stickers";
import BootSound from "@/components/home/BootSound";

export default function HeroQuote({ heroImage, heroVideo, quote, dateLabel, nextEvent }) {
  const { ref, offset } = useParallax(0.35);

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 scale-110 will-change-transform"
          style={{ transform: `translate3d(0, ${offset}px, 0) scale(1.14)` }}
        >
          {heroVideo ? (
            <video
              src={heroVideo}
              poster={heroImage}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="FuturaSims channel reel"
              className="h-full w-full object-cover"
            />
          ) : (
            <Image
              src={heroImage}
              alt="A neon-lit virtual villa at night with a glowing pool"
              className="h-full w-full object-cover"
              fittingType="fill"
            />
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/75 via-background/45 to-background" />
        <div className="absolute inset-0 aurora opacity-50 mix-blend-screen" />
      </div>

      <div
        className="pointer-events-none absolute right-6 top-24 hidden lg:block xl:right-20"
        aria-hidden="true"
      >
        <BunnySticker className="drift h-24 w-24 rotate-6 drop-shadow-[0_0_34px_rgba(77,201,255,0.55)]" />
      </div>
      <div
        className="pointer-events-none absolute right-40 top-56 hidden xl:block"
        aria-hidden="true"
      >
        <LlamaSticker className="h-16 w-16 -rotate-12 drop-shadow-[0_0_28px_rgba(255,127,196,0.5)]" />
      </div>

      <div className="relative mx-auto flex min-h-[74vh] max-w-[1400px] flex-col justify-end px-5 pb-24 pt-20 md:min-h-[86vh] md:px-10 md:pb-32 md:pt-28">
        <div className="rise max-w-3xl">
          <p className="mono-label text-[hsl(var(--neon-blue))]">[ transmission_01 — the studio ]</p>
          <h1 className="mt-6 font-heading text-[15vw] font-semibold uppercase leading-[0.82] tracking-[-0.04em] sm:text-[11vw] md:text-[8.5rem]">
            <span className="gradient-text">Futura</span>
            <span className="text-foreground">Sims</span>
          </h1>
          <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-foreground/80 md:text-lg">
            Builds, character creation and story series from a neon-lit corner of the simulation.
            New episodes weekly, live builds most Wednesdays.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="https://www.youtube.com/@FuturaSims"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[hsl(var(--neon-violet))] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-primary-foreground transition-all duration-300 hover:shadow-[0_0_40px_-10px_hsl(var(--neon-violet))]"
            >
              Watch the latest
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <Link
              to="/schedule"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground transition-colors duration-300 hover:border-[hsl(var(--neon-blue))] hover:text-[hsl(var(--neon-blue))]"
            >
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              This week's schedule
            </Link>
          </div>
        </div>

        <div className="mt-9">
          <BootSound />
        </div>

        {nextEvent && (
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-foreground/15 pt-5">
            <span className="mono-label text-[hsl(var(--neon-pink))]">Next up</span>
            <span className="font-heading text-sm uppercase tracking-[0.1em] md:text-base">{nextEvent.title}</span>
            <span className="mono-label">
              {nextEvent.dayLabel} — {nextEvent.start_time} {nextEvent.location ? `— ${nextEvent.location}` : ""}
            </span>
          </div>
        )}
      </div>

      <div className="relative mx-auto -mt-14 max-w-[1400px] px-5 pb-4 md:px-10 md:-mt-20">
        <figure className="panel rise rounded-lg p-7 md:p-12" style={{ "--d": "160ms" }}>
          <div className="flex items-center justify-between gap-4">
            <p className="mono-label text-[hsl(var(--neon-pink))]">Quote of the day</p>
            <p className="mono-label hidden sm:block">{dateLabel}</p>
          </div>
          <blockquote className="font-quote mt-6 text-[1.75rem] leading-[1.15] tracking-[-0.01em] md:text-5xl">
            “{quote?.text}”
          </blockquote>
          <figcaption className="mono-label mt-6">— {quote?.author}</figcaption>
        </figure>
      </div>
    </section>
  );
}