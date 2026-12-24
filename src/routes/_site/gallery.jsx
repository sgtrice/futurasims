import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import PageIntro from "@/components/PageIntro";
import CategoryFilter from "@/components/CategoryFilter";
import LookbookShelf from "@/components/gallery/LookbookShelf";
import { getCasOutfits } from "@/lib/content";
import { LOOKBOOKS } from "@/lib/lookbooks";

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
          "The CAS lookbooks — futuristic, throwback, solar punk and luxury — with the pack breakdown and the sim file for every look.",
      },
    ],
  }),
  loader: async () => {
    const outfits = await getCasOutfits();
    return { outfits };
  },
  component: GalleryPage,
});

function GalleryPage() {
  const { outfits } = Route.useLoaderData();
  const { theme } = Route.useSearch();
  const [activeTheme, setActiveTheme] = useState(theme || "all");

  const options = LOOKBOOKS.map((book) => ({
    value: book.key,
    label: book.label,
    count: outfits.filter((outfit) => outfit.theme === book.key).length,
  }));

  return (
    <>
      <PageIntro
        code="[ 03 — gallery ]"
        title="Lookbooks, renders and set stills."
        description="Pick a lookbook to see every CAS look in it, with the pack breakdown and the sim file for each one."
        icon="cat"
      />
      <CategoryFilter
        code="[ lookbooks — filter ]"
        options={options}
        value={activeTheme}
        onChange={setActiveTheme}
        total={outfits.length}
      />
      <LookbookShelf outfits={outfits} theme={activeTheme} />
    </>
  );
}