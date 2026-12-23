import { Image } from "@/components/ui/image";
import { Download, Maximize2 } from "lucide-react";
import { lookbookLabel } from "@/lib/lookbooks";

export default function OutfitCard({ outfit, onSelect }) {
  const items = outfit.items || [];

  const media = (
    <>
      <Image
        src={outfit.image}
        alt={outfit.name}
        className="h-full w-full object-cover"
        fittingType="fill"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent" />
      {onSelect && (
        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-foreground/25 bg-background/60 text-foreground opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      )}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <p className="mono-label text-[hsl(var(--neon-pink))]">{lookbookLabel(outfit.theme)}</p>
        <h3 className="mt-1.5 font-heading text-lg uppercase tracking-[0.06em]">{outfit.name}</h3>
      </div>
    </>
  );

  return (
    <article className="panel panel-hover overflow-hidden rounded-lg">
      <div className="relative aspect-[3/4] overflow-hidden">
        {onSelect ? (
          <button
            type="button"
            onClick={() => onSelect(outfit)}
            aria-label={`Open ${outfit.name} in a bigger view`}
            className="group block h-full w-full text-left"
          >
            {media}
          </button>
        ) : (
          media
        )}
      </div>

      <div className="p-4">
        <p className="mono-label text-[hsl(var(--neon-blue))]">pack breakdown</p>
        <ul className="mt-3 space-y-2">
          {items.map((row) => (
            <li
              key={row.piece}
              className="flex items-baseline justify-between gap-3 border-b border-border/50 pb-2 last:border-0 last:pb-0"
            >
              <span className="text-sm leading-snug text-foreground/85">{row.piece}</span>
              <span className="shrink-0 rounded-full border border-[hsl(var(--neon-blue))]/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[hsl(var(--neon-blue))]">
                {row.pack}
              </span>
            </li>
          ))}
        </ul>

        {outfit.download_url ? (
          <a
            href={outfit.download_url}
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[hsl(var(--neon-violet))] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-primary-foreground transition-shadow duration-300 hover:shadow-[0_0_30px_-10px_hsl(var(--neon-violet))]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download sim
          </a>
        ) : (
          <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Sim file coming soon
          </p>
        )}
      </div>
    </article>
  );
}