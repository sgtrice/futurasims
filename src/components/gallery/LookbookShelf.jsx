import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Image } from "@/components/ui/image";
import LookbookBook from "@/components/gallery/LookbookBook";
import OutfitDialog from "@/components/gallery/OutfitDialog";
import OutfitCard from "@/components/cas/OutfitCard";
import { LOOKBOOKS } from "@/lib/lookbooks";

export default function LookbookShelf({ outfits, theme = "all" }) {
  const [openKey, setOpenKey] = useState(null);
  const [selected, setSelected] = useState(null);

  const books = theme === "all" ? LOOKBOOKS : LOOKBOOKS.filter((book) => book.key === theme);

  const active = LOOKBOOKS.find((lookbook) => lookbook.key === openKey);
  const activeOutfits = active ? outfits.filter((outfit) => outfit.theme === active.key) : [];

  const countFor = (key) => outfits.filter((outfit) => outfit.theme === key).length;
  const coverFor = (key) => outfits.find((outfit) => outfit.theme === key)?.image;

  return (
    <section id="lookbooks" className="mx-auto max-w-[1400px] scroll-mt-28 px-5 pb-14 md:px-10 md:pb-20">
      {active ? (
        <>
          <div className="flex flex-wrap items-center gap-5 border-b border-border/60 pb-6">
            <span className="relative hidden h-28 w-[5.25rem] shrink-0 overflow-hidden rounded-[3px] rounded-l-[6px] border border-border/80 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.95)] sm:block">
              {coverFor(active.key) && (
                <Image
                  src={coverFor(active.key)}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover opacity-70"
                  fittingType="fill"
                />
              )}
              <span className="absolute inset-0 bg-gradient-to-br from-background/85 to-background/95" aria-hidden="true" />
              <span className="icon-glow absolute inset-0 m-auto h-10 w-10 overflow-hidden rounded-full">
                <Image
                  src={active.icon}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                  fittingType="fill"
                />
              </span>
            </span>

            <div className="min-w-0 flex-1">
              <p className="mono-label text-[hsl(var(--neon-pink))]">
                {active.code} — lookbook · {activeOutfits.length} looks
              </p>
              <h2 className="mt-1.5 font-heading text-2xl uppercase tracking-[0.05em] md:text-4xl">
                {active.label}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">{active.blurb}</p>
            </div>

            <button
              type="button"
              onClick={() => setOpenKey(null)}
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-300 hover:border-[hsl(var(--neon-blue))] hover:text-[hsl(var(--neon-blue))]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to the shelf
            </button>
          </div>

          {activeOutfits.length ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {activeOutfits.map((outfit) => (
                <OutfitCard key={outfit.id} outfit={outfit} onSelect={setSelected} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-sm text-muted-foreground">No looks in this lookbook yet.</p>
          )}
        </>
      ) : (
        <>
          <p className="mono-label text-[hsl(var(--neon-blue))]">[ lookbooks — pick a book ]</p>
          <h2 className="mt-3 font-heading text-2xl uppercase tracking-[0.05em] md:text-3xl">
            The shelf
          </h2>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Four volumes of CAS looks. Open one to see every outfit inside, with the pack each piece
            comes from.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {books.map((lookbook) => (
              <LookbookBook
                key={lookbook.key}
                lookbook={lookbook}
                cover={coverFor(lookbook.key)}
                count={countFor(lookbook.key)}
                countLabel={countFor(lookbook.key) === 1 ? "look" : "looks"}
                onSelect={() => setOpenKey(lookbook.key)}
              />
            ))}
          </div>

          <div className="mt-6 h-2 rounded-b-sm bg-gradient-to-b from-border/80 via-border/30 to-transparent" aria-hidden="true" />
        </>
      )}

      <OutfitDialog
        outfit={selected}
        open={Boolean(selected)}
        onOpenChange={(next) => {
          if (!next) setSelected(null);
        }}
      />
    </section>
  );
}