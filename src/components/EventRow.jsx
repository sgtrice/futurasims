import { useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { formatLocalTime } from "@/lib/timezone";

const TYPE_STYLES = {
  stream: "text-[hsl(var(--neon-blue))] border-[hsl(var(--neon-blue))]/40",
  premiere: "text-[hsl(var(--neon-pink))] border-[hsl(var(--neon-pink))]/40",
  upload: "text-[hsl(var(--neon-violet))] border-[hsl(var(--neon-violet))]/40",
  community: "text-foreground border-border",
  collab: "text-foreground border-border",
};

export default function EventRow({ event, dayLabel }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="group relative border-b border-border/60">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center gap-4 py-5 text-left md:gap-8"
      >
        <span className="absolute -left-[5px] top-1/2 hidden h-2 w-2 -translate-y-1/2 rounded-full bg-[hsl(var(--neon-violet))] shadow-[0_0_16px_hsl(var(--neon-violet))] md:block" />

        <div className="w-14 shrink-0 md:w-24">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {dayLabel?.weekday}
          </p>
          <p className="font-heading text-lg leading-none md:text-2xl">{dayLabel?.day}</p>
        </div>

        <div className="w-14 shrink-0 md:w-20">
          <p className="font-mono text-xs text-foreground/85 md:text-sm">{formatLocalTime(event.date, event.start_time)}</p>
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate font-heading text-base font-medium tracking-[-0.01em] md:text-xl">
            {event.title}
          </p>
          <p className="mono-label mt-1.5">
            {event.type}
            {event.location ? ` — ${event.location}` : ""}
          </p>
        </div>

        <span
          className={`hidden shrink-0 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] sm:inline-block ${
            TYPE_STYLES[event.type] || TYPE_STYLES.community
          }`}
        >
          {event.type}
        </span>

        <ChevronDown
          className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="rise pb-6 pl-0 md:pl-32">
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{event.description}</p>
          <p className="mono-label mt-4 flex items-center gap-2">
            <MapPin className="h-3 w-3 text-[hsl(var(--neon-pink))]" aria-hidden="true" />
            {event.location} — {formatLocalTime(event.date, event.start_time)}
            {event.end_time 
              ? ` to ${formatLocalTime(event.date, event.end_time)}` 
              : ""}
          </p>
        </div>
      )}
    </div>
  );
}