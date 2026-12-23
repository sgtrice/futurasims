import { Image } from "@/components/ui/image";
import { ArrowUpRight } from "lucide-react";
import useParallax from "@/hooks/useParallax";

export default function SeriesCard({ item, className = "" }) {
  const { ref, offset } = useParallax(0.06);

  return (
    <a
      ref={ref}
      href={item.href}
      target="_blank"
      rel="noreferrer"
      className={`group relative block overflow-hidden rounded-lg border border-border/70 ${className}`}
    >
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 scale-110 will-change-transform"
          style={{ transform: `translate3d(0, ${offset}px, 0) scale(1.08)` }}
        >
          <Image
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:saturate-150"
            fittingType="fill"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-transparent" />
      </div>

      <div className="relative flex h-full flex-col justify-between p-6 md:p-8">
        <div className="flex items-start justify-between">
          <span className="mono-label text-[hsl(var(--neon-blue))]">{item.code}</span>
          <ArrowUpRight
            className="h-4 w-4 text-foreground/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[hsl(var(--neon-pink))]"
            aria-hidden="true"
          />
        </div>

        <div>
          <h3 className="font-heading text-2xl font-medium uppercase tracking-[-0.01em] md:text-3xl">
            {item.title}
          </h3>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-foreground/85">
            {item.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <p className="mono-label">{item.meta}</p>
            {(item.themes || []).slice(0, 3).map((theme) => (
              <span
                key={theme}
                className="rounded-full border border-border/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground"
              >
                {theme}
              </span>
            ))}
          </div>
        </div>
      </div>
    </a>
  );
}