import { Image } from "@/components/ui/image";

export default function LookbookBook({
  lookbook,
  cover,
  count,
  onSelect,
  kindLabel = "lookbook",
  countLabel = "looks",
  showIcon = false,
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Open the ${lookbook.label} ${kindLabel}`}
      className="group relative block w-full text-left"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-[3px] rounded-l-[7px] border border-border/80 shadow-[0_30px_60px_-32px_rgba(0,0,0,0.95)] transition-transform duration-500 ease-out group-hover:-translate-y-2">
        {cover ? (
          <Image
            src={cover}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
            fittingType="fill"
          />
        ) : (
          <div className="absolute inset-0 aurora" aria-hidden="true" />
        )}
        <div
          className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-background via-background/90 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-y-0 left-0 w-3 border-r border-black/60 bg-gradient-to-r from-black/75 via-black/30 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-y-0 left-3 w-px bg-foreground/10"
          aria-hidden="true"
        />

        <div className="relative flex h-full flex-col justify-between p-4 pl-6 md:p-5 md:pl-7">
          <div className="flex items-start justify-between gap-2">
            <span className="mono-label text-[hsl(var(--neon-pink))]">{lookbook.code}</span>
            <span className="mono-label">{count} {countLabel}</span>
          </div>

          {showIcon && (
            <span className="icon-glow h-11 w-11 overflow-hidden rounded-full md:h-14 md:w-14">
              <Image
                src={lookbook.icon}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover"
                fittingType="fill"
              />
            </span>
          )}

          <div>
            <span className="mono-label block text-[hsl(var(--neon-blue))]">{kindLabel}</span>
            <span className="mt-1.5 block font-heading text-lg uppercase tracking-[0.06em] md:text-2xl">
              {lookbook.label}
            </span>
            <span className="mono-label mt-2 block text-foreground/60 transition-colors duration-300 group-hover:text-foreground">
              open book →
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}