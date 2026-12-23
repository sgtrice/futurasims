import { createFileRoute } from "@tanstack/react-router";
import PageIntro from "@/components/PageIntro";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { PlumbobSticker } from "@/components/stickers/Stickers";
import { getGallery } from "@/lib/content";

export const Route = createFileRoute("/_site/gallery")({
  validateSearch: (search) => ({
    theme: typeof search.theme === "string" ? search.theme : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Gallery — FuturaSims" },
      {
        name: "description",
        content:
          "Renders from every build, CAS lookbook and story set, filterable by building themes and CAS themes.",
      },
    ],
  }),
  loader: () => getGallery(),
  component: GalleryPage,
});

function GalleryPage() {
  const items = Route.useLoaderData();
  const { theme } = Route.useSearch();

  return (
    <>
      <PageIntro
        code="[ 03 — gallery ]"
        title="Renders, lookbooks and set stills."
        description="Filter by building themes or CAS themes. Everything here comes from a build or an episode you can watch."
      >
        <PlumbobSticker className="mt-8 h-12 w-12 -rotate-6 drop-shadow-[0_0_20px_rgba(181,123,255,0.5)]" />
      </PageIntro>
      <GalleryGrid items={items} initialTheme={theme} />
    </>
  );
}