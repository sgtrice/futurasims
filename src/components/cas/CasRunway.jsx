import { Image } from "@/components/ui/image";

export default function CasRunway({ outfits, className = "" }) {
  if (!outfits?.length) return null;

  return (
    <div className={`relative overflow-hidden rounded-lg border border-border/70 bg-card/50 ${className}`}>
      <div className="aurora absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="grid-bg absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="runway-track relative flex w-max items-end py-8">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-end" aria-hidden={copy === 1}>
            {outfits.map((outfit) => (
              <div key={`${copy}-${outfit.id}`} className="mr-4 shrink-0">
                <Image
                  src={outfit.image}
                  alt={copy === 0 ? outfit.name : ""}
                  className="h-[280px] w-[210px] rounded-md border border-border/60 object-cover md:h-[340px] md:w-[255px]"
                  fittingType="fill"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-background to-transparent"
        aria-hidden="true"
      />
      <div className="relative flex items-center justify-between border-t border-border/60 px-4 py-3">
        <span className="mono-label">season 02 — cas runway</span>
        <span className="mono-label text-[hsl(var(--neon-pink))]">{outfits.length} looks</span>
      </div>
    </div>
  );
}