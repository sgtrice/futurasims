import { useState } from "react";
import EventRow from "@/components/EventRow";
import { formatDay, monthKey, monthLabel } from "@/lib/format";

export default function ScheduleBoard({ events, today }) {
  const months = Array.from(new Set(events.map((event) => monthKey(event.date)).filter(Boolean)));
  const [month, setMonth] = useState(months[0] || "all");

  const visible = month === "all" ? events : events.filter((event) => monthKey(event.date) === month);

  const groups = [];
  visible.forEach((event) => {
    const last = groups[groups.length - 1];
    if (last && last.date === event.date) last.items.push(event);
    else groups.push({ date: event.date, items: [event] });
  });

  return (
    <section className="mx-auto max-w-[1400px] px-5 py-14 md:px-10 md:py-20">
      <div className="flex flex-wrap items-center gap-2">
        {["all", ...months].map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setMonth(key)}
            className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-300 ${
              month === key
                ? "border-[hsl(var(--neon-violet))] bg-[hsl(var(--neon-violet))]/15 text-foreground"
                : "border-border text-muted-foreground hover:border-[hsl(var(--neon-blue))] hover:text-[hsl(var(--neon-blue))]"
            }`}
          >
            {key === "all" ? "All dates" : monthLabel(key)}
          </button>
        ))}
      </div>

      <div className="mt-10">
        {groups.length === 0 && (
          <p className="text-sm text-muted-foreground">Nothing scheduled for this month yet.</p>
        )}

        {groups.map((group) => {
          const day = formatDay(group.date);
          const isPast = group.date < today;
          return (
            <div key={group.date} className="mb-10 md:mb-14">
              <div className="mb-2 flex items-baseline gap-4">
                <p className="font-heading text-sm uppercase tracking-[0.16em] text-foreground/80">
                  {day.weekday} {day.day} {day.month}
                </p>
                <span className="h-px flex-1 bg-border" />
                {isPast && <span className="mono-label">past</span>}
              </div>
              <div className={`md:pl-4 ${isPast ? "opacity-60" : ""}`}>
                {group.items.map((event) => (
                  <EventRow key={event.id} event={event} dayLabel={day} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mono-label border-t border-border/60 pt-6">
        All times are listed as published — check Discord for same-day changes
      </p>
    </section>
  );
}