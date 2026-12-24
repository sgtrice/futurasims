import { createFileRoute } from "@tanstack/react-router";
import PageIntro from "@/components/PageIntro";
import BuildBooks from "@/components/builds/BuildBooks";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { getBuilds } from "@/lib/content";
import { THEME_GROUPS } from "@/lib/themes";

const BUILDING_GROUPS = THEME_GROUPS.filter((group) => group.key === "building");

export const Route = createFileRoute("/_site/builds")({
  head: () => ({
    meta: [
      { title: "Builds — FuturaSims" },
      {
        name: "description",
        content:
          "The build books: modern, cyberpunk, coastal and cozy lots, with every render from each build.",
      },
    ],
  }),
  loader: async () => {
    const builds = await getBuilds();
    return { builds };
  },
  component: BuildsPage,
});

function BuildsPage() {
  const { builds } = Route.useLoaderData();

  return (
    <>
      <PageIntro
        code="[ 03 — builds ]"
        title="Build books, floor plans and speed-builds."
        description="Pick a build book to see every lot inside it, then browse the renders by theme."
        icon="building"
      />
      <GalleryGrid items={builds} groups={BUILDING_GROUPS} />
      <BuildBooks builds={builds} />
    </>
  );
}