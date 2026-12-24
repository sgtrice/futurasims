import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import CasRunway from "@/components/cas/CasRunway";
import { Button } from "@/components/ui/button";

export default function GalleryPreview({ outfits }) {
  return (
    <section id="gallery" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 py-20 md:px-10 md:pt-20 md:pb-10">
      <SectionHeader
        code="[ 02 — cas ]"
        icon="cat"
        title={
          <Link
            to="/gallery"
            className="transition-colors duration-300 hover:text-[hsl(var(--neon-pink))]"
          >
            The CAS Runway
          </Link>
        }
        action={
          <Link
            to="/gallery"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[hsl(var(--neon-blue))] transition-colors hover:text-[hsl(var(--neon-pink))]"
          >
            Open lookbooks
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        }
      />

      <div className="mt-8">
        <CasRunway outfits={outfits} />
      </div>

      <div className="mt-8 flex justify-center">
        <Button asChild size="lg" className="group rounded-full px-7 font-mono text-[11px] uppercase tracking-[0.16em]">
          <Link to="/gallery">
            Browse the lookbooks
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}