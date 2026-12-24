import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import DownloadCard from "@/components/DownloadCard";

export default function DownloadsPreview({ items }) {
  return (
    <section className="relative border-y border-border/60 bg-[hsl(var(--ink))]/60">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeader
          code="[ 05 — downloads ]"
          icon="panda"
          title="Take the files with you."
          description="Tray files, CC lists, wallpapers and pose packs. Free, always."
          action={
            <Link
              to="/downloads"
              className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[hsl(var(--neon-blue))] transition-colors hover:text-[hsl(var(--neon-pink))]"
            >
              All downloads
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {items.slice(0, 3).map((item) => (
            <DownloadCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}