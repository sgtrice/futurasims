import { Image } from "@/components/ui/image";
import { LOOKBOOKS } from "@/lib/lookbooks";

export default function LookbookNav({ active, onSelect, counts }) {
  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-10 md:px-10">
      <p className="mono-label text-[hsl(var(--neon-blue))]">[ lookbooks — pick a style ]</p>
      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {LOOKBOOKS.map((lookbook) => {
          const selected = active === lookbook.key;
          return (
            <button
              key={lookbook.key}
              type="button"
              onClick={() => onSelect(lookbook.key)}
              aria-pressed={selected}
              className={`panel panel-hover flex items-center gap-3 rounded-lg p-3 text-left md:p-4 ${
                selected ? "border-[hsl(var(--neon-pink))]/70" : ""
              }`}
            >
              <span className="icon-glow h-12 w-12 shrink-0 overflow-hidden rounded-full md:h-14 md:w-14">
                <Image
                  src={lookbook.icon}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                  fittingType="fill"
                />
              </span>
              <span className="min-w-0">
                <span className="mono-label block text-[hsl(var(--neon-pink))]">{lookbook.code}</span>
                <span className="mt-1 block font-heading text-sm uppercase tracking-[0.08em] md:text-base">
                  {lookbook.label}
                </span>
                <span className="mono-label mt-0.5 block">{counts[lookbook.key] || 0} looks</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}