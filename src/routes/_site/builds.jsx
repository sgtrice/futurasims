import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import PageIntro from "@/components/PageIntro";
import BuildBooks from "@/components/builds/BuildBooks";
import BuildQuote from "@/components/builds/BuildQuote";
import CategoryFilter from "@/components/CategoryFilter";
import { getBuilds } from "@/lib/content";
import { BUILD_BOOKS } from "@/lib/buildbooks";

const DATE_FMT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "America/New_York",
});

const ISO_FMT = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "America/New_York",
});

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
    const now = new Date();
    return {
      builds,
      quoteDateLabel: DATE_FMT.format(now),
      quoteDayNumber: Math.floor(Date.parse(ISO_FMT.format(now)) / 86400000),
    };
  },
  component: BuildsPage,
});

function BuildsPage() {
  const { builds, quoteDateLabel, quoteDayNumber } = Route.useLoaderData();
  const [activeTheme, setActiveTheme] = useState("all");

  const options = BUILD_BOOKS.map((book) => ({
    value: book.key,
    label: book.label,
    count: builds.filter((item) => item.theme === book.key).length,
  }));

  return (
    <>
      <PageIntro
        code="[ 03 — builds ]"
        title="Build books, floor plans and speed-builds."
        description="Pick a build book to see every lot inside it, then browse the renders by theme."
        icon="building"
      />
      <BuildBooks builds={builds} theme={activeTheme} />
      <BuildQuote dayNumber={quoteDayNumber} dateLabel={quoteDateLabel} />
      <CategoryFilter
        code="[ build books — filter ]"
        options={options}
        value={activeTheme}
        onChange={setActiveTheme}
        total={builds.length}
      />
    </>
  );
}