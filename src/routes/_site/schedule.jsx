import { createFileRoute } from "@tanstack/react-router";
import PageIntro from "@/components/PageIntro";
import ScheduleBoard from "@/components/schedule/ScheduleBoard";
import { getSchedule } from "@/lib/content";

export const Route = createFileRoute("/_site/schedule")({
  head: () => ({
    meta: [
      { title: "Airing schedule — FuturaSims" },
      {
        name: "description",
        content:
          "Every stream, premiere, upload and community challenge on the FuturaSims calendar, with dates, times and what to expect.",
      },
    ],
  }),
  loader: () => getSchedule(),
  component: SchedulePage,
});

function SchedulePage() {
  const { events, today } = Route.useLoaderData();

  return (
    <>
      <PageIntro
        code="[ 01 — airing schedule ]"
        icon="calendar"
        title="Every stream, premiere and upload in one place."
        description="Live builds most Wednesdays, new uploads midweek, story chapters every other Sunday. Expand any row for the full brief."
      />
      <ScheduleBoard events={events} today={today} />
    </>
  );
}