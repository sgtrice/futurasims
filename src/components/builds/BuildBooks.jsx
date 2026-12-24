import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Image } from "@/components/ui/image";
import LookbookBook from "@/components/gallery/LookbookBook";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { BUILD_BOOKS, buildBookLabel } from "@/lib/buildbooks";
import { themeLabel } from "@/lib/themes";

export default function BuildBooks({ builds, theme = "all" }) {
  const [openKey, setOpenKey] = useState(null);
  const [selected, setSelected] = useState(null);

  const books = theme === "all" ? BUILD_BOOKS : BUILD_BOOKS.filter((book) => book.key === theme);

  const active = BUILD_BOOKS.find((book) => book.key === openKey);
  const activeBuilds = active ? builds.filter((item) => item.theme === active.key) : [];

  const countFor = (key) => builds.filter((item) => item.theme === key).length;
  const coverFor = (key) => builds.find((item) => item.theme === key)?.image;

  return (
    <section id="build-books" className="mx-auto max-w-[1400px] scroll-mt-28 px-5 pb-14 pt-14 md:px-10 md:pb-20 md:pt-20">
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
                {active.code} — build book · {activeBuilds.length} builds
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

          {activeBuilds.length ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeBuilds.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item)}
                  className="group overflow-hidden rounded-lg border border-border/60 text-left panel-hover"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                        fittingType="fill"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <p className="mono-label text-[hsl(var(--neon-pink))]">
                      build — {themeLabel(item.theme)}
                    </p>
                    <p className="mt-1.5 font-heading text-sm uppercase tracking-[0.06em]">{item.title}</p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-8 text-sm text-muted-foreground">No builds in this book yet.</p>
          )}
        </>
      ) : (
        <>
          <p className="mono-label text-[hsl(var(--neon-blue))]">[ build books — pick a book ]</p>
          <h2 className="mt-3 font-heading text-2xl uppercase tracking-[0.05em] md:text-3xl">
            The build shelf
          </h2>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Four volumes of lots. Open one to see every build inside it.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {books.map((book) => (
              <LookbookBook
                key={book.key}
                lookbook={book}
                cover={coverFor(book.key)}
                count={countFor(book.key)}
                onSelect={() => setOpenKey(book.key)}
                kindLabel="build book"
                countLabel={countFor(book.key) === 1 ? "build" : "builds"}
                showIcon
              />
            ))}
          </div>

          <div className="mt-6 h-2 rounded-b-sm bg-gradient-to-b from-border/80 via-border/30 to-transparent" aria-hidden="true" />
        </>
      )}

      <Dialog open={Boolean(selected)} onOpenChange={(next) => !next && setSelected(null)}>
        <DialogContent className="max-h-[92vh] max-w-5xl overflow-y-auto border-border bg-card p-0">
          {selected && (
            <>
              <div className="bg-[hsl(var(--ink))]">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  className="max-h-[70vh] w-full object-contain"
                  fittingType="fit"
                />
              </div>
              <div className="p-6 md:p-8">
                <p className="mono-label text-[hsl(var(--neon-pink))]">
                  {buildBookLabel(selected.theme)} — build
                </p>
                <DialogTitle className="mt-2 font-heading text-2xl uppercase tracking-[0.05em]">
                  {selected.title}
                </DialogTitle>
                {selected.caption && (
                  <DialogDescription className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {selected.caption}
                  </DialogDescription>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}