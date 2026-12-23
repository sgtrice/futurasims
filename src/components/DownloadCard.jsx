import { Image } from "@/components/ui/image";
import { ArrowDownToLine } from "lucide-react";

export default function DownloadCard({ item }) {
  return (
    <article className="panel panel-hover group flex flex-col overflow-hidden rounded-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"
          fittingType="fill"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-border bg-background/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[hsl(var(--neon-blue))] backdrop-blur">
          {item.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-base font-medium leading-snug tracking-[-0.01em] md:text-lg">
          {item.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>

        <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4">
          <p className="mono-label">
            {item.theme ? `${item.theme} — ` : ""}
            {item.version} — {item.file_size}
          </p>
          <a
            href={item.file_url}
            download
            target="_blank"
            rel="noreferrer"
            aria-label={`Download ${item.title}`}
            className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--neon-violet))]/45 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-all duration-300 hover:border-[hsl(var(--neon-pink))] hover:text-[hsl(var(--neon-pink))]"
          >
            <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
            Get it
          </a>
        </div>
      </div>
    </article>
  );
}