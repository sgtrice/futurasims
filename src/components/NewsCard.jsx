import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import StickerCover from "@/components/stickers/StickerCover";
import { ArrowUpRight } from "lucide-react";
import { formatLongDate } from "@/lib/format";

export default function NewsCard({ post, featured = false }) {
  return (
    <Link
      to="/news/$slug"
      params={{ slug: post.slug }}
      className={`panel panel-hover group flex overflow-hidden rounded-lg ${
        featured ? "flex-col md:flex-row" : "flex-col"
      }`}
    >
      <div className={`relative overflow-hidden ${featured ? "md:w-1/2 aspect-[16/10] md:aspect-auto" : "aspect-[16/10]"}`}>
        {post.cover_image ? (
          <Image
            src={post.cover_image}
            alt={post.title}
            className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"
            fittingType="fill"
          />
        ) : (
          <StickerCover variant={post.tag} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
      </div>

      <div className={`flex flex-1 flex-col p-5 md:p-6 ${featured ? "justify-center" : ""}`}>
        <div className="flex items-center gap-3">
          <span className="mono-label text-[hsl(var(--neon-pink))]">{post.tag}</span>
          <span className="mono-label">/ {formatLongDate(post.published_date)}</span>
        </div>
        <h3
          className={`mt-3 font-heading font-medium leading-snug tracking-[-0.01em] ${
            featured ? "text-xl md:text-3xl" : "text-base md:text-lg"
          }`}
        >
          {post.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <span className="mono-label mt-5 inline-flex items-center gap-2 text-foreground/80 transition-colors group-hover:text-[hsl(var(--neon-blue))]">
          Read
          <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}