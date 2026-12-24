import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { formatDay } from "@/lib/format";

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

export const getHomeData = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const base44 = context.getBase44();

  const [series, events, gallery, downloads, news, quotes, outfits] = await Promise.all([
    base44.entities.Series.list({ sort: "order", limit: 8 }),
    base44.entities.Event.list({ sort: "date", limit: 100 }),
    base44.entities.GalleryItem.list({ sort: "order", limit: 8 }),
    base44.entities.Download.list({ sort: "order", limit: 6 }),
    base44.entities.NewsPost.list({ sort: "-published_date", limit: 6 }),
    base44.entities.Quote.list({ limit: 60 }),
    base44.entities.CasOutfit.list({ sort: "order", limit: 12 }),
  ]);

  const today = todayISO();
  const upcoming = events.items.filter((event) => event.date >= today).slice(0, 4);
  const nextEvent = upcoming[0]
    ? { ...upcoming[0], dayLabel: formatDay(upcoming[0].date).full }
    : null;

  const quoteList = quotes.items;
  const dayNumber = Math.floor(Date.parse(today) / 86400000);
  const quote = quoteList.length ? quoteList[dayNumber % quoteList.length] : null;

  return {
    series: series.items,
    events: upcoming,
    nextEvent,
    gallery: gallery.items.slice(0, 4),
    outfits: outfits.items,
    downloads: downloads.items,
    news: news.items.slice(0, 3),
    quote,
    dateLabel: DATE_FMT.format(new Date()),
  };
});

export const getSchedule = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const base44 = context.getBase44();
  const events = await base44.entities.Event.list({ sort: "date", limit: 200 });
  return { events: events.items, today: todayISO() };
});

export const getGallery = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const base44 = context.getBase44();
  const items = await base44.entities.GalleryItem.list({ sort: "order", limit: 200 });
  return items.items;
});

export const getBuilds = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const base44 = context.getBase44();
  const items = await base44.entities.GalleryItem.filter(
    { category: "build" },
    { sort: "order", limit: 200 },
  );
  return items.items;
});

export const getCasOutfits = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const base44 = context.getBase44();
  const outfits = await base44.entities.CasOutfit.list({ sort: "order", limit: 24 });
  return outfits.items;
});

export const getDownloads = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const base44 = context.getBase44();
  const items = await base44.entities.Download.list({ sort: "order", limit: 100 });
  return items.items;
});

export const getNews = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const base44 = context.getBase44();
  const posts = await base44.entities.NewsPost.list({ sort: "-published_date", limit: 100 });
  return posts.items;
});

export const getPost = createServerFn({ method: "GET" })
  .validator(z.object({ slug: z.string().min(1).max(200) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const matches = await base44.entities.NewsPost.filter({ slug: data.slug }, { limit: 1 });
    const post = matches.items?.[0] ?? null;
    if (!post) return null;

    const recent = await base44.entities.NewsPost.list({ sort: "-published_date", limit: 4 });
    return {
      post,
      related: recent.items.filter((item) => item.id !== post.id).slice(0, 2),
    };
  });