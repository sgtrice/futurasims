import { useEffect, useState } from "react";
import { Image } from "@/components/ui/image";
import { X } from "lucide-react";
import IconCover from "@/components/icons/IconCover";
import { THEME_GROUPS, themeLabel } from "@/lib/themes";

export default function GalleryGrid({ items, initialTheme, groups = THEME_GROUPS }) {
  const [theme, setTheme] = useState(initialTheme || "all");
  const [active, setActive] = useState(null);

  const counts = items.reduce((acc, item) => {
    if (item.theme) acc[item.theme] = (acc[item.theme] || 0) + 1;
    return acc;
  }, {});

  const visible = theme === "all" ? items : items.filter((item) => item.theme === theme);

  useEffect(() => {
    if (!active) return;
    const onKey = (event) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section className="mx-auto max-w-[1400px] px-5 py-14 md:px-10 md:py-20">
      <div className="mb-8">
        <p className="mono-label text-[hsl(var(--neon-blue))]">[ renders — filter ]</p>
        <h2 className="mt-3 font-heading text-2xl uppercase tracking-[0.05em] md:text-3xl">
          Browse by category
        </h2>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme("all")}
            className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-300 ${
              theme === "all"
                ? "border-[hsl(var(--neon-violet))] bg-[hsl(var(--neon-violet))]/15 text-foreground"
                : "border-border text-muted-foreground hover:border-[hsl(var(--neon-blue))] hover:text-[hsl(var(--neon-blue))]"
            }`}
          >
            All ({items.length})
          </button>
        </div>

        {groups.map((group) => {
          const available = group.themes.filter((option) => counts[option.value]);
          if (!available.length) return null;
          return (
            <div key={group.key} className="flex flex-wrap items-center gap-2">
              <span className="mono-label mr-1 w-full sm:w-32">{group.label}</span>
              {available.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setTheme(option.value)}
                  className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                    theme === option.value
                      ? "border-[hsl(var(--neon-pink))] bg-[hsl(var(--neon-pink))]/15 text-foreground"
                      : "border-border text-muted-foreground hover:border-[hsl(var(--neon-pink))] hover:text-[hsl(var(--neon-pink))]"
                  }`}
                >
                  {option.label} ({counts[option.value]})
                </button>
              ))}
            </div>
          );
        })}
      </div>

      <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {visible.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item)}
            className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-lg border border-border/60 text-left"
          >
            <div className="relative overflow-hidden">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.title}
                  className="w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                  fittingType="fill"
                />
              ) : (
                <IconCover variant={item.category} className="aspect-[4/5]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="mono-label text-[hsl(var(--neon-pink))]">
                  {item.category} — {themeLabel(item.theme)}
                </p>
                <p className="mt-1.5 font-heading text-sm uppercase tracking-[0.06em]">{item.title}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-10 text-sm text-muted-foreground">Nothing in this theme yet.</p>
      )}

      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-background/95 p-4 backdrop-blur-md md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close image"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground hover:border-[hsl(var(--neon-pink))]"
          >
            <X className="h-4 w-4" />
          </button>
          <figure
            className="max-h-full w-full max-w-4xl overflow-hidden rounded-lg border border-border"
            onClick={(event) => event.stopPropagation()}
          >
            {active.image ? (
              <Image
                src={active.image}
                alt={active.title}
                className="max-h-[70vh] w-full object-contain"
                fittingType="fit"
              />
            ) : (
              <IconCover variant={active.category} className="h-[40vh]" />
            )}
            <figcaption className="border-t border-border bg-card p-4">
              <p className="mono-label text-[hsl(var(--neon-blue))]">
                {active.category} — {themeLabel(active.theme)}
              </p>
              <p className="mt-2 font-heading text-base">{active.title}</p>
              {active.caption && (
                <p className="mt-1 text-sm text-muted-foreground">{active.caption}</p>
              )}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}