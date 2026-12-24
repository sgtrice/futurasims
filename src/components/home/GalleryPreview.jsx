import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import SectionHeader from "@/components/SectionHeader";
import CasRunway from "@/components/cas/CasRunway";
import useParallax from "@/hooks/useParallax";

function Tile({ item, className = "", speed = 0.08 }) {
  const { ref, offset } = useParallax(speed);
  return (
    <Link
      ref={ref}
      to="/gallery"
      className={`group relative block overflow-hidden rounded-lg border border-border/60 ${className}`}
    >
      <div
        className="absolute inset-0 scale-110 will-change-transform"
        style={{ transform: `translate3d(0, ${offset}px, 0) scale(1.08)` }}
      >
        <Image
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover opacity-85 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
          fittingType="fill"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative flex h-full items-end p-5">
        <div>
          <p className="mono-label text-[hsl(var(--neon-pink))]">{item.category}</p>
          <p className="mt-1.5 font-heading text-sm font-medium uppercase tracking-[0.06em] md:text-base">
            {item.title}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default function GalleryPreview({ items, outfits }) {
  const [first, second, third, fourth] = items || [];

  return (
    <section id="gallery" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 py-20 md:px-10 md:py-28">
      <SectionHeader
        code="[ 03 — gallery ]"
        icon="cat"
        title="The renders that didn't make the video."
        action={
          <Link
            to="/gallery"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[hsl(var(--neon-blue))] transition-colors hover:text-[hsl(var(--neon-pink))]"
          >
            Open gallery
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        }
      />

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="mono-label text-[hsl(var(--neon-pink))]">[ cas — runway ]</p>
          <Link
            to="/gallery"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
          >
            See every look →
          </Link>
        </div>
        <CasRunway outfits={outfits} />
      </div>

      {first && (
        <div className="mt-6 grid grid-cols-2 gap-4 md:mt-8 md:grid-cols-12 md:gap-5">
          <Tile item={first} className="col-span-2 aspect-[4/3] md:col-span-7 md:aspect-[16/11]" speed={0.1} />
          <Tile item={second} className="col-span-1 aspect-[3/4] md:col-span-5 md:aspect-[16/11]" speed={0.05} />
          {third && <Tile item={third} className="col-span-1 aspect-[3/4] md:col-span-5 md:aspect-[16/11]" speed={0.07} />}
          {fourth && <Tile item={fourth} className="col-span-2 aspect-[4/3] md:col-span-7 md:aspect-[16/11]" speed={0.12} />}
        </div>
      )}
    </section>
  );
}