import { Image } from "@/components/ui/image";
import OutfitCard from "@/components/cas/OutfitCard";

export default function LookbookSection({ lookbook, outfits }) {
  return (
    <section id={`lookbook-${lookbook.key}`} className="scroll-mt-28">
      <div className="flex items-center gap-4 border-b border-border/60 pb-4">
        <span className="icon-glow h-12 w-12 shrink-0 overflow-hidden rounded-full md:h-14 md:w-14">
          <Image
            src={lookbook.icon}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover"
            fittingType="fill"
          />
        </span>
        <div className="min-w-0">
          <p className="mono-label text-[hsl(var(--neon-pink))]">{lookbook.code} — lookbook</p>
          <h2 className="mt-1 font-heading text-xl uppercase tracking-[0.06em] md:text-2xl">
            {lookbook.label}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{lookbook.blurb}</p>
        </div>
      </div>

      {outfits.length ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {outfits.map((outfit) => (
            <OutfitCard key={outfit.id} outfit={outfit} />
          ))}
        </div>
      ) : (
        <p className="mt-6 text-sm text-muted-foreground">No looks in this lookbook yet.</p>
      )}
    </section>
  );
}