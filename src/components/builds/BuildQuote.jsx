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
    <figure className="mt-7 max-w-2xl">
      <div className="flex items-center gap-4">
        <p className="mono-label text-[hsl(var(--neon-pink))]">Quote of the day — on building</p>
        {dateLabel && <span className="mono-label hidden sm:block">{dateLabel}</span>}
      </div>
      <blockquote className="font-quote mt-4 text-xl leading-[1.3] tracking-[0.01em] drop-shadow-[0_2px_12px_rgba(4,2,12,0.95)] md:text-3xl">
        “{quote.text}”
      </blockquote>
      <figcaption className="mono-label mt-4">— {quote.author}</figcaption>
    </figure>
  );
}