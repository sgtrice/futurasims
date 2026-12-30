
import { CASOUTFITS } from "@/lib/data/casOutfits";
import { EVENTS } from "@/lib/data/events";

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

export async function getHomeData() {
    return {
      series: [],
      events: (await getSchedule()).events.slice(0, 3),
      nextEvent: EVENTS.find(event => new Date(event.date) >= new Date()) || null,
      gallery: await getGallery(),
      outfits: await getCasOutfits(),
      downloads: await getDownloads(),
      news: await getNews(),
      quote,
      dateLabel: DATE_FMT.format(new Date()),
    };
}

export async function getSchedule() {
  return {
    events: EVENTS,
    today: todayISO(),
  };
}

export async function getGallery() {
  return [];
};

export async function getBuilds() {
  return [];
}

export async function getCasOutfits() {
  return CASOUTFITS;
}

export async function getDownloads() {
  return [];
}

export async function getNews() {
  return [];
}

export async function getPost({ slug }) {
  return null;
}
