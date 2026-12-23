import { createFileRoute } from "@tanstack/react-router";
import PageIntro from "@/components/PageIntro";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import LookbookShelf from "@/components/gallery/LookbookShelf";
import CasRunway from "@/components/cas/CasRunway";
import { getCasOutfits, getGallery } from "@/lib/content";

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
          "Renders from every build and story set, plus the CAS lookbooks — futuristic, throwback, solar punk and luxury — with sims you can download.",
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
        title="Lookbooks, renders and set stills."
        description="Pick a lookbook to see every CAS look in it, with the pack breakdown and the sim file for each one."
        icon="cat"
      />
      <CasRunway outfits={outfits} />
      <LookbookShelf outfits={outfits} />
      <GalleryGrid items={items} initialTheme={theme} />
    </>
  );
}