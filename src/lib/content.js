
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { formatDay } from "@/lib/format";
import { CASOUTFITS } from "@/lib/lookbooks";

const quotes = [
  {
    text: "Every world begins with a little imagination.",
    author: "FuturaSims",
  },
  {
    text: "Build the life you dream of, one detail at a time.",
    author: "FuturaSims",
  },
  {
    text: "Creativity is where the ordinary becomes extraordinary.",
    author: "FuturaSims",
  },
  {
    text: "Your story deserves a world of its own.",
    author: "FuturaSims",
  },
  {
    text: "A little chaos, a lot of creativity, and endless possibilities.",
    author: "FuturaSims",
  },
  {
    text: "Design your dreams. Build your reality.",
    author: "FuturaSims",
  },
  {
    text: "The best stories are the ones you create yourself.",
    author: "FuturaSims",
  },
  {
    text: "Every pixel holds a possibility.",
    author: "FuturaSims",
  },
  {
    text: "Let your imagination glow brighter than the neon lights.",
    author: "FuturaSims",
  },
  {
    text: "There are no limits in a world built by you.",
    author: "FuturaSims",
  },
];


const DATE_FMT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "America/New_York",
});

const ISO_FMT = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "America/New_York",
});

function todayISO() {
  return ISO_FMT.format(new Date());
}

const dayNumber = Math.floor(Date.now() / 86400000);
const quote = quotes[dayNumber % quotes.length];

export const getHomeData = createServerFn({ method: "GET" }).handler(
  async () => {
    return {
      series: [],
      events: [],
      nextEvent: null,
      gallery: [],
      outfits: await getCasOutfits(),
      downloads: [],
      news: [],
      quote,
      dateLabel: DATE_FMT.format(new Date()),
    };
  },
);

export const getSchedule = createServerFn({ method: "GET" }).handler(
  async () => ({
    events: [],
    today: todayISO(),
  }),
);

export const getGallery = createServerFn({ method: "GET" }).handler(
  async () => [],
);

export const getBuilds = createServerFn({ method: "GET" }).handler(
  async () => [],
);

export const getCasOutfits = createServerFn({ method: "GET" }).handler(
  async () => { return CASOUTFITS; },
);

export const getDownloads = createServerFn({ method: "GET" }).handler(
  async () => [],
);

export const getNews = createServerFn({ method: "GET" }).handler(
  async () => [],
);

export const getPost = createServerFn({ method: "GET" })
  .validator(z.object({ slug: z.string().min(1).max(200) }))
  .handler(async () => null);
