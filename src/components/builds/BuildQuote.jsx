const BUILDING_QUOTES = [
  { text: "Every lot starts as an empty square and a bad idea you're willing to fix.", author: "FuturaSims" },
  { text: "Build the room you can't afford in real life, then light it like a music video.", author: "FuturaSims" },
  { text: "A good floor plan forgives a hundred questionable wallpaper choices.", author: "FuturaSims" },
  { text: "Cheat the money, never the layout.", author: "FuturaSims" },
  { text: "The roof will fight you. Build it last and win anyway.", author: "FuturaSims" },
  { text: "Save every ten minutes and name the file something you'll actually recognise.", author: "FuturaSims" },
];

export default function BuildQuote({ dayNumber = 0, dateLabel }) {
  const quote = BUILDING_QUOTES[Math.abs(dayNumber) % BUILDING_QUOTES.length];

  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-14 md:px-10 md:pb-20">
      <figure className="panel relative overflow-hidden rounded-sm px-6 py-10 md:px-12 md:py-14">
        <div className="absolute inset-0 aurora opacity-40" aria-hidden="true" />
        <div className="relative">
          <div className="flex items-center gap-4">
            <p className="mono-label text-[hsl(var(--neon-pink))]">Quote of the day — on building</p>
            {dateLabel && <span className="mono-label hidden sm:block">{dateLabel}</span>}
          </div>
          <blockquote className="font-quote mt-5 max-w-3xl text-xl leading-[1.3] tracking-[0.01em] md:text-3xl">
            “{quote.text}”
          </blockquote>
          <figcaption className="mono-label mt-4">— {quote.author}</figcaption>
        </div>
      </figure>
    </section>
  );
}