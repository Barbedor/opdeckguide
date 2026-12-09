import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Preserve the submitted quantities exactly.
const rows = [
 ["J999", "nico-robin-eb05", "12-06", "Singapore", "T4 (10-2)", "BCF", "Bandai", "1xEB05-010 4xOP09-102 4xOP13-113 3xEB05-050 4xEB05-057 4xOP17-109 3xEB05-052 4xEB04-058 4xEB05-055 4xOP17-114 1xOP17-112 4xEB04-018 4xEB05-016 3xOP17-022 4xOP14-118"],
 ["Alfred", "franky-op18", "12-06", "Singapore", "T4", "BCF", "Bandai", "1xOP18-021 3xOP09-069 4xOP18-061 1xST18-004 2xOP18-066 4xOP18-072 1xEB02-061 4xEB02-017 3xOP13-037 2xOP18-027 4xOP18-034 3xOP18-118 4xOP09-078 4xOP18-075 4xOP18-076 4xOP18-077 3xOP18-078"],
 ["gabriel", "buggy-op09", "12-06", "Singapore", "T16", "BCF", "Bandai", "1xOP09-042 4xOP09-056 2xOP18-051 4xST25-002 4xST25-004 4xST25-005 4xOP16-056 4xOP09-048 2xOP16-051 4xST33-004 4xST25-003 4xEB05-021 3xOP09-051 2xOP18-059 4xOP09-057 1xOP06-058"],
 ["Tako", "rocks-d-xebec-op17", "12-06", "Japan", "T16 (8-1)", "Regional", "Bandai(Tokyo)", "1xOP17-039 4xOP08-051 4xOP17-045 4xOP17-052 4xOP17-054 4xOP17-042 2xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
];

const entries = rows.map(([author, leaderSlug, monthDay, country, placement, eventType, host, text]) => {
 const cards = text.split(" ").map((item, index) => {
  const [quantity, code] = item.split("x");
  const card = catalog.get(code);
  const img = getClassicCardImage(code) ?? card?.fullUrl;
  if (!img) throw new Error(`Missing card image for ${code}`);
  return { code, count: Number(quantity), name: card?.name ?? code, img, role: index === 0 ? "Leader" : "Character" };
 });
 const slug = `${leaderSlug}-eb05-east-${monthDay}-${author.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
 const [month, day] = monthDay.split("-");
 const date = `2026-${month}-${day}`;
 return { format: "eb05-op18", region: "east", slug, leaderSlug, deckTemplate: slug, title: `${cards[0].name} EB05 + OP18 ${eventType}`, eventName: eventType, eventType, placement, date, author, country, location: country, host, cards };
});

export const eb05EastDec06MoreDeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05EastDec06MoreEntrySeeds = entries.map(({ cards, ...entry }) => entry);
