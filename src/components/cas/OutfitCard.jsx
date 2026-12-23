import { Image } from "@/components/ui/image";
import { themeLabel } from "@/lib/themes";

export default function OutfitCard({ outfit }) {
  const items = outfit.items || [];

  return (
    <article className="panel panel-hover overflow-hidden rounded-lg">
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={outfit.image}
          alt={outfit.name}
          className="h-full w-full object-cover"
          fittingType="fill"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="mono-label text-[hsl(var(--neon-pink))]">{themeLabel(outfit.theme)}</p>
          <h3 className="mt-1.5 font-heading text-lg uppercase tracking-[0.06em]">{outfit.name}</h3>
        </div>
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
      </div>
    </article>
  );
}