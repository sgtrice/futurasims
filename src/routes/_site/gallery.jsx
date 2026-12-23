import { createFileRoute } from "@tanstack/react-router";
import PageIntro from "@/components/PageIntro";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { getCasOutfits, getGallery } from "@/lib/content";
import CasRunway from "@/components/cas/CasRunway";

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
  loader: async () => {
    const [items, outfits] = await Promise.all([getGallery(), getCasOutfits()]);
    return { items, outfits };
  },
  component: GalleryPage,
});

function GalleryPage() {
  const { items, outfits } = Route.useLoaderData();
  const { theme } = Route.useSearch();

  return (
    <>
      <PageIntro
        code="[ 03 — gallery ]"
        title="Renders, lookbooks and set stills."
        description="Filter by building themes or CAS themes. Everything here comes from a build or an episode you can watch."
        icon="cat"
      />
      <CasRunway outfits={outfits} />
      <GalleryGrid items={items} initialTheme={theme} />
    </>
  );
}