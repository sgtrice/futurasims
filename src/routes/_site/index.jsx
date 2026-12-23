import { createFileRoute } from "@tanstack/react-router";
import HeroQuote from "@/components/home/HeroQuote";
import SeriesGrid from "@/components/home/SeriesGrid";
import ThemesSection from "@/components/home/ThemesSection";
import SchedulePreview from "@/components/home/SchedulePreview";
import GalleryPreview from "@/components/home/GalleryPreview";
import DownloadsPreview from "@/components/home/DownloadsPreview";
import NewsPreview from "@/components/home/NewsPreview";
import { getHomeData } from "@/lib/content";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "FuturaSims — Builds, CAS & Stories from a neon-lit world" },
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
  const { series, events, nextEvent, gallery, downloads, news, quote, dateLabel } =
    Route.useLoaderData();

  return (
    <>
      <HeroQuote
        heroImage={BRAND.heroImage}
        heroVideo={BRAND.heroVideo}
        quote={quote}
        dateLabel={dateLabel}
        nextEvent={nextEvent}
      />
      <SeriesGrid items={series} />
      <ThemesSection />
      <SchedulePreview events={events} />
      <GalleryPreview items={gallery} />
      <DownloadsPreview items={downloads} />
      <NewsPreview items={news} />
    </>
  );
}