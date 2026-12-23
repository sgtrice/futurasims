import { Image } from "@/components/ui/image";
import SectionHeader from "@/components/SectionHeader";
import OutfitCard from "@/components/cas/OutfitCard";
import { BunnySticker } from "@/components/stickers/Stickers";

export default function CasRunway({ outfits }) {
  if (!outfits?.length) return null;

  return (
    <section id="cas-runway" className="mx-auto max-w-[1400px] px-5 pb-14 md:px-10 md:pb-20">
      <SectionHeader
        code="[ cas — runway ]"
        title="The runway, look by look."
        description="Every CAS look from the latest season, walking in order. Each card lists the exact pieces and the pack each one comes from."
        action={
          <BunnySticker className="h-9 w-9 -rotate-6 drop-shadow-[0_0_16px_rgba(77,201,255,0.5)]" />
        }
      />

      <div className="relative overflow-hidden rounded-lg border border-border/70 bg-card/50">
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

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {outfits.map((outfit) => (
          <OutfitCard key={outfit.id} outfit={outfit} />
        ))}
      </div>
    </section>
  );
}