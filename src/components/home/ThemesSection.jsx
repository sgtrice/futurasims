import { Link } from "@tanstack/react-router";
import SectionHeader from "@/components/SectionHeader";
import { THEME_GROUPS } from "@/lib/themes";

export default function ThemesSection() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-4 md:px-10">
      <SectionHeader
        code="[ 01b — themes ]"
        title="Browse by theme."
        description="Every build and every look falls into a theme. Pick one to jump straight to those renders."
      />

      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        {THEME_GROUPS.map((group) => (
          <div key={group.key} className="panel rounded-lg p-6 md:p-8">
            <div className="flex items-center justify-between">
              <p className="mono-label text-[hsl(var(--neon-pink))]">{group.label}</p>
              <span className="mono-label">{group.code}</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.themes.map((theme) => (
                <Link
                  key={theme.value}
                  to="/gallery"
                  search={{ theme: theme.value }}
                  className="rounded-full border border-border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-all duration-300 hover:border-[hsl(var(--neon-blue))] hover:text-[hsl(var(--neon-blue))]"
                >
                  {theme.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}