import { createFileRoute } from "@tanstack/react-router";
import PageIntro from "@/components/PageIntro";
import NewsCard from "@/components/NewsCard";
import { getNews } from "@/lib/content";

export const Route = createFileRoute("/_site/news/")({
  head: () => ({
    meta: [
      { title: "News — FuturaSims" },
      {
        name: "description",
        content: "Studio notes, series announcements and build releases from the FuturaSims channel.",
      },
    ],
  }),
  loader: () => getNews(),
  component: NewsPage,
});

function NewsPage() {
  const posts = Route.useLoaderData();
  const [featured, ...rest] = posts;

  return (
    <>
      <PageIntro
        code="[ 05 — news ]"
        title="Studio notes."
        description="Series announcements, build releases and the occasional milestone post."
        icon="curtain"
      />
      <section className="mx-auto max-w-[1400px] px-5 py-14 md:px-10 md:py-20">
        {!featured && <p className="text-sm text-muted-foreground">No posts yet.</p>}
        <div className="grid gap-4 md:gap-5">
          {featured && <NewsCard post={featured} featured />}
          <div className="grid gap-4 sm:grid-cols-2 md:gap-5">
            {rest.map((post) => (
              <NewsCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}