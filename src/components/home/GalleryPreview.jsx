import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import CasRunway from "@/components/cas/CasRunway";

export default function GalleryPreview({ outfits }) {
  return (
    <section id="gallery" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 py-20 md:px-10 md:py-28">
      <SectionHeader
        code="[ 02 — gallery ]"
        icon="cat"
        title="The CAS Runway"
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
        <div className="mb-3 flex items-center justify-end">
          <Link
            to="/gallery"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
          >
            See every look →
          </Link>
        </div>
        <CasRunway outfits={outfits} />
      </div>
    </section>
  );
}