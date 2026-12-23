import { Image } from "@/components/ui/image";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Download } from "lucide-react";
import { lookbookLabel } from "@/lib/lookbooks";

export default function OutfitDialog({ outfit, open, onOpenChange }) {
  if (!outfit) return null;
  const items = outfit.items || [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] max-w-5xl overflow-y-auto border-border bg-card p-0">
        <div className="grid md:grid-cols-[1.05fr_0.95fr]">
          <div className="relative bg-[hsl(var(--ink))]">
            <Image
              src={outfit.image}
              alt={outfit.name}
              className="h-full max-h-[70vh] w-full object-contain md:max-h-none md:min-h-[70vh]"
              fittingType="fit"
            />
          </div>

          <div className="flex flex-col p-6 md:p-8">
            <p className="mono-label text-[hsl(var(--neon-pink))]">{lookbookLabel(outfit.theme)}</p>
            <DialogTitle className="mt-2 font-heading text-2xl uppercase tracking-[0.05em] md:text-3xl">
              {outfit.name}
            </DialogTitle>
            {outfit.description && (
              <DialogDescription className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {outfit.description}
              </DialogDescription>
            )}

            <p className="mono-label mt-6 text-[hsl(var(--neon-blue))]">pack breakdown</p>
            <ul className="mt-3 space-y-2.5">
              {items.map((row) => (
                <li
                  key={row.piece}
                  className="flex items-baseline justify-between gap-3 border-b border-border/50 pb-2.5 last:border-0 last:pb-0"
                >
                  <span className="text-sm leading-snug text-foreground/85">{row.piece}</span>
                  <span className="shrink-0 rounded-full border border-[hsl(var(--neon-blue))]/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[hsl(var(--neon-blue))]">
                    {row.pack}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6">
              {outfit.download_url ? (
                <a
                  href={outfit.download_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[hsl(var(--neon-violet))] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-primary-foreground transition-shadow duration-300 hover:shadow-[0_0_30px_-10px_hsl(var(--neon-violet))]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download sim
                </a>
              ) : (
                <p className="text-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Sim file coming soon
                </p>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}