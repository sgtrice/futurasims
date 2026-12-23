import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import PageIntro from "@/components/PageIntro";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import LookbookNav from "@/components/gallery/LookbookNav";
import LookbookSection from "@/components/gallery/LookbookSection";
import CasRunway from "@/components/cas/CasRunway";
import { LOOKBOOKS } from "@/lib/lookbooks";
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
  const [activeLookbook, setActiveLookbook] = useState(null);

  const counts = outfits.reduce((acc, outfit) => {
    if (outfit.theme) acc[outfit.theme] = (acc[outfit.theme] || 0) + 1;
    return acc;
  }, {});

  const handleSelect = (key) => {
    setActiveLookbook(key);
    document.getElementById(`lookbook-${key}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <PageIntro
        code="[ 03 — gallery ]"
        title="Lookbooks, renders and set stills."
        description="Pick a lookbook to see every CAS look in it, with the pack breakdown and the sim file for each one."
        icon="cat"
      />
      <CasRunway outfits={outfits} />
      <LookbookNav active={activeLookbook} onSelect={handleSelect} counts={counts} />
      <div className="mx-auto max-w-[1400px] space-y-14 px-5 pb-16 md:px-10 md:pb-24">
        {LOOKBOOKS.map((lookbook) => (
          <LookbookSection
            key={lookbook.key}
            lookbook={lookbook}
            outfits={outfits.filter((outfit) => outfit.theme === lookbook.key)}
          />
        ))}
      </div>
      <GalleryGrid items={items} initialTheme={theme} />
    </>
  );
}