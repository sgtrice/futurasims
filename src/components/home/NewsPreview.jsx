import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import NewsCard from "@/components/NewsCard";

export default function NewsPreview({ items }) {
  const [featured, ...rest] = items;
  if (!featured) return null;

  return (
    <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
      <SectionHeader
        code="[ 06 — ideas & shorts ]"
        icon="curtain"
        title="Ideas, shorts & concepts."
        action={
          <Link
            to="/news"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[hsl(var(--neon-blue))] transition-colors hover:text-[hsl(var(--neon-pink))]"
          >
            All posts
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        }
      />
      <div className="grid gap-4 md:gap-5">
        <NewsCard post={featured} featured />
        <div className="grid gap-4 sm:grid-cols-2 md:gap-5">
          {rest.slice(0, 2).map((post) => (
            <NewsCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}