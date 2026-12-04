import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Keep submitted quantities exactly as provided, including any repeated codes.
const rows = [
 ["El", "rp-luffy-st10", "12-03", "Europe", "1st (5-0)", "Standard Battle", "711Games Fellbach(21)", "1xST10-002 4xEB05-033 4xOP05-067 4xST18-001 4xOP17-074 4xEB01-061 2xP-107 4xOP05-119 4xOP01-016 4xEB04-002 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["Lestevej", "nico-robin-eb05", "12-03", "Spain", "1st (5-0)", "Standard Battle", "GeekLogiaShop", "1xEB05-010 4xOP09-106 3xOP13-113 3xEB05-050 3xEB05-057 4xOP17-109 3xOP12-112 3xEB05-052 2xEB04-058 4xEB05-055 3xOP17-114 1xOP17-112 2xEB04-018 3xOP18-031 2xOP13-031 3xEB05-016 3xOP17-022 4xOP14-118"],
 ["Henrique Vaz", "saint-im-gunko-op18", "12-03", "Brazil", "2nd (5-1)", "Shop Event", "Megageek", "1xOP18-060 4xOP18-084 4xOP18-085 4xOP18-083 2xOP18-088 4xOP18-119 4xOP18-093 2xOP02-121 2xEB05-034 4xOP18-064 2xST34-004 1xOP18-065 4xOP18-095 4xOP18-096 4xOP15-078 1xOP05-077 4xOP18-097"],
 ["Budwiser", "buggy-op09", "12-03", "Australia", "1st (4-0)", "Standard Battle", "Good Games Rockingham", "1xOP09-042 4xOP09-056 4xOP18-047 4xST25-001 4xST25-002 4xST25-005 1xEB05-028 3xOP16-056 4xOP09-048 2xOP16-051 4xST25-003 4xEB05-021 4xOP09-051 2xOP18-059 4xOP09-057 2xOP06-058"],
 ["MarcoTheG", "ms-all-sunday-op18", "12-01", "Europe", "1st (4-0)", "Standard Battle", "Nextturncards(12)", "1xOP18-041 4xOP09-056 4xOP16-054 2xOP16-055 2xOP18-047 3xOP18-051 4xOP18-053 4xOP18-054 1xEB05-028 4xOP16-045 4xOP16-056 3xOP18-049 3xOP18-050 4xOP18-052 4xOP18-048 4xOP18-046"],
 ["Nico Fernando", "rp-luffy-st10", "11-30", "USA", "1st (4-0)", "Standard Battle", "LGS", "1xST10-002 4xEB05-033 4xOP05-067 4xOP17-074 2xEB01-061 4xOP05-119 4xOP01-016 4xEB04-002 4xOP17-016 4xEB04-007 2xOP08-118 4xOP15-078 4xOP09-078 2xOP10-019 4xST31-005"],
 ["Stefano Vinci", "buggy-op09", "11-29", "Europe", "T4", "Regional", "VictoryRoad", "1xOP09-042 4xOP09-056 1xOP18-047 2xST25-001 4xST25-002 4xST25-005 4xOP16-056 4xOP09-048 2xOP12-049 4xST25-003 4xEB05-021 4xOP09-051 4xOP09-057 4xOP09-060 3xOP16-058 2xEB02-031"],
];

const entries = rows.map(([author, leaderSlug, monthDay, country, placement, eventType, host, text]) => {
 const cards = text.split(" ").map((item, index) => {
  const [quantity, code] = item.split("x");
  const card = catalog.get(code);
  const img = getClassicCardImage(code) ?? card?.fullUrl;
  if (!img) throw new Error(`Missing card image for ${code}`);
  return { code, count: Number(quantity), name: card?.name ?? code, img, role: index === 0 ? "Leader" : "Character" };
 });
 const slug = `${leaderSlug}-eb05-west-${monthDay}-${author.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
 const [month, day] = monthDay.split("-");
 const date = `2026-${month}-${day}`;
 return { format: "eb05-op18", region: "west", slug, leaderSlug, deckTemplate: slug, title: `${cards[0].name} EB05 + OP18 ${eventType}`, eventName: eventType, eventType, placement, date, author, country, location: country, host, cards };
});

export const eb05WestNov30Dec03MoreDeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05WestNov30Dec03MoreEntrySeeds = entries.map(({ cards, ...entry }) => entry);
