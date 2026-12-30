import { createFileRoute } from "@tanstack/react-router";
import HeroQuote from "@/components/home/HeroQuote";
import SeriesSection from "@/components/home/SeriesSection";
import SchedulePreview from "@/components/home/SchedulePreview";
import GalleryPreview from "@/components/home/GalleryPreview";
import DownloadsPreview from "@/components/home/DownloadsPreview";
import NewsPreview from "@/components/home/NewsPreview";
import { getHomeData } from "@/lib/content";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "FuturaSims — Builds, CAS & Interiors from a neon-lit world" },
      {
        name: "description",
        content:
          "Build showcases, CAS lookbooks and story series, plus the live airing schedule, downloads, gallery and news from FuturaSims.",
      },
    ],
  }),
  loader: () => getHomeData(),
  component: HomePage,
});

function HomePage() {
  const { series, events, nextEvent, outfits, downloads, news, quote, dateLabel } =
    Route.useLoaderData();

  const byKind = (...kinds) =>
    series.filter((item) => kinds.includes((item.title || "").toLowerCase()));

  return (
    <>
      <HeroQuote heroImage={BRAND.heroImage} quote={quote} dateLabel={dateLabel} />
      <SchedulePreview events={events} nextEvent={nextEvent} />
      <GalleryPreview outfits={outfits} />
      <SeriesSection
        id="builds"
        code="[ 03 — builds ]"
        icon="building"
        title="Architectural Builds"
        description="Full speed-builds from an empty lot to a finished home, with floor plans, materials and the lighting pass."
        items={byKind("building")}
        className="md:pt-8"
      />
      {/* <SeriesSection
        id="interiors"
        code="[ 04 — interiors ]"
        icon="alien"
        title="Interiors"
        description="Room-by-room interior tours with styling notes, palettes and every pack used."
        items={byKind("interiors", "stories")}
      /> */}
      <SeriesSection
        id="challenges"
        code="[ 04 — challenges ]"
        icon="trophy"
        title="Challenges"
        description="Ridiculous rules, tight budgets, one save file."
        items={byKind("challenges")}
      />
      <NewsPreview items={news} />
      <DownloadsPreview items={downloads} />
    </>
  );
}