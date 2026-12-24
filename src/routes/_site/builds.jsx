import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import PageIntro from "@/components/PageIntro";
import BuildBooks from "@/components/builds/BuildBooks";
import CategoryFilter from "@/components/CategoryFilter";
import { getBuilds } from "@/lib/content";
import { BUILD_BOOKS } from "@/lib/buildbooks";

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
      <CategoryFilter
        code="[ build books — filter ]"
        options={options}
        value={activeTheme}
        onChange={setActiveTheme}
        total={builds.length}
      />
      <BuildBooks builds={builds} theme={activeTheme} />
    </>
  );
}