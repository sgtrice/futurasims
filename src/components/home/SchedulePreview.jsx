import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import EventRow from "@/components/EventRow";
import { formatDay } from "@/lib/format";

export default function SchedulePreview({ events }) {
  return (
    <section className="relative overflow-hidden border-y border-border/60 bg-[hsl(var(--ink))]/60">
      <div className="absolute inset-0 aurora opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeader
          code="[ 01 — airing schedule ]"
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