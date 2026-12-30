import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import EventRow from "@/components/EventRow";
import { formatDay } from "@/lib/format";
import { formatLocalTime } from "@/lib/timezone";

export default function SchedulePreview({ events, nextEvent }) {

  console.log('events: ', events);


  return (
    <section className="relative overflow-hidden border-y border-border/60 bg-[hsl(var(--ink))]/60">
      <div className="absolute inset-0 aurora opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-20">
        <SectionHeader
          code="[ 01 — airing schedule ]"
          icon="calendar"
          title="What's airing next."
          action={
            <Link
              to="/schedule"
              className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[hsl(var(--neon-blue))] transition-colors hover:text-[hsl(var(--neon-pink))]"
            >
              Full calendar
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          }
        />

        <div className="md:pl-4">
          {nextEvent && (
            <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-border/70 py-4">
              <span className="mono-label text-[hsl(var(--neon-pink))]">Next up</span>
              <span className="font-heading text-sm uppercase tracking-[0.1em] md:text-base">{nextEvent.title}</span>
              <span className="mono-label">
                {nextEvent.dayLabel} — {formatLocalTime(nextEvent.date, nextEvent.start_time)} {nextEvent.location ? `— ${nextEvent.location}` : ""}
              </span>
            </div>
          )}
          {events.map((event) => (
            <EventRow key={event.id} event={event} dayLabel={formatDay(event.date)} />
          ))}
        </div>

        <p className="mono-label mt-8">
          Times shown in your local timezone — live builds usually run three hours
        </p>
      </div>
    </section>
  );
}