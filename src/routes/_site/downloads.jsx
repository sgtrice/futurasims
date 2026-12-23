import { createFileRoute } from "@tanstack/react-router";
import PageIntro from "@/components/PageIntro";
import DownloadsGrid from "@/components/downloads/DownloadsGrid";
import { StickerRow } from "@/components/stickers/Stickers";
import { getDownloads } from "@/lib/content";

export const Route = createFileRoute("/_site/downloads")({
  head: () => ({
    meta: [
      { title: "Downloads — FuturaSims" },
      {
        name: "description",
        content: "Tray files, CC lists, wallpapers and pose packs from every FuturaSims build and lookbook.",
      },
    ],
  }),
  loader: () => getDownloads(),
  component: DownloadsPage,
});

function DownloadsPage() {
  const items = Route.useLoaderData();

  return (
    <>
      <PageIntro
        code="[ 04 — downloads ]"
        title="Take the files with you."
        description="Tray files, CC lists, wallpapers and pose packs. Free to use, credit appreciated, no paywalls."
      >
        <StickerRow />
      </PageIntro>
      <DownloadsGrid items={items} />
    </>
  );
}