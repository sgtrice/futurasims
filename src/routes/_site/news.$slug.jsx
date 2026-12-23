import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import { Image } from "@/components/ui/image";
import { ArrowLeft } from "lucide-react";
import NewsCard from "@/components/NewsCard";
import StickerCover from "@/components/stickers/StickerCover";
import useParallax from "@/hooks/useParallax";
import { formatLongDate } from "@/lib/format";
import { getPost } from "@/lib/content";

export const Route = createFileRoute("/_site/news/$slug")({
  loader: async ({ params }) => {
    const data = await getPost({ data: { slug: params.slug } });
    if (!data) throw notFound();
    return data;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.post?.title ?? "News"} — FuturaSims` },
      { name: "description", content: loaderData?.post?.excerpt ?? "" },
    ],
  }),
  component: NewsPostPage,
});

function NewsPostPage() {
  const { post, related } = Route.useLoaderData();
  const { ref, offset } = useParallax(0.25);

  return (
    <article>
      <div ref={ref} className="relative h-[46vh] min-h-[320px] overflow-hidden border-b border-border/60">
        <div
          className="absolute inset-0 scale-110 will-change-transform"
          style={{ transform: `translate3d(0, ${offset}px, 0) scale(1.12)` }}
        >
          {post.cover_image ? (
            <Image
              src={post.cover_image}
              alt={post.title}
              className="h-full w-full object-cover opacity-80"
              fittingType="fill"
            />
          ) : (
            <StickerCover variant={post.tag} />
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      <div className="mx-auto max-w-3xl px-5 pb-6 pt-10 md:px-10">
        <Link
          to="/news"
          className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-[hsl(var(--neon-blue))]"
        >
          <ArrowLeft className="h-3 w-3 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
          All news
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="mono-label text-[hsl(var(--neon-pink))]">{post.tag}</span>
          <span className="mono-label">/ {formatLongDate(post.published_date)}</span>
          {post.author && <span className="mono-label">/ {post.author}</span>}
        </div>

        <h1 className="mt-4 font-heading text-3xl font-medium leading-tight tracking-[-0.02em] md:text-5xl">
          {post.title}
        </h1>

        {post.excerpt && (
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">{post.excerpt}</p>
        )}

        <div className="mt-8 border-t border-border/60 pt-8 text-[15px] leading-relaxed text-foreground/85 [&_a]:text-[hsl(var(--neon-blue))] [&_a]:underline [&_h2]:mt-8 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:text-foreground [&_li]:mt-2 [&_p]:mt-5 [&_strong]:text-foreground [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5">
          <ReactMarkdown>{post.body || ""}</ReactMarkdown>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto max-w-[1400px] px-5 pb-10 pt-6 md:px-10">
          <div className="mb-6 flex items-center gap-4">
            <span className="mono-label">Keep reading</span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:gap-5">
            {related.map((item) => (
              <NewsCard key={item.id} post={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}