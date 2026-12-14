import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Keep submitted quantities exactly as provided, including repeated codes.
const rows = [
 ["RichardPresnell", "nico-robin-eb05", "12-10", "USA", "1st (5-0)", "SB", "LGS", "1xEB05-010 4xOP09-106 3xOP13-113 3xEB05-050 4xEB05-057 4xOP17-109 3xEB05-052 2xEB04-058 4xEB05-055 3xOP14-108 3xOP17-114 3xEB04-018 3xOP18-031 1xOP13-031 4xEB05-016 3xOP17-022 3xOP14-118"],
 ["Chema", "nico-robin-eb05", "12-10", "USA", "1st (5-0)", "SB", "LGS", "1xEB05-010 4xOP09-106 3xOP13-113 3xEB05-050 3xEB05-057 4xOP17-109 3xOP12-112 3xEB05-052 2xEB04-058 4xEB05-055 3xOP17-114 1xOP17-112 2xEB04-018 3xOP18-031 2xOP13-031 3xEB05-016 3xOP17-022 4xOP14-118"],
 ["Ricky (Xaxa)", "franky-op18", "12-10", "Australia", "1st (4-0)", "SB", "GGC", "1xOP18-021 4xOP18-061 3xOP18-072 3xEB02-017 3xOP13-037 3xOP13-027 4xOP18-027 4xOP18-034 1xOP18-029 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 4xOP18-038"],
 ["WarrenVideoGames", "franky-op18", "12-09", "UK", "1st (4-0)", "SB", "The Game Store(21)", "1xOP18-021 4xOP18-061 4xEB02-035 2xEB02-061 4xEB02-017 2xOP18-026 4xPRB02-005 3xOP18-027 1xOP06-118 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 4xOP18-078 3xOP18-038"],
 ["Rolas", "spandam-op18", "12-09", "Europe", "1st (5-0)", "ShopEvent", "NoSleep", "1xOP18-079 4xOP18-105 3xOP18-108 4xOP17-109 2xEB05-051 2xEB04-058 4xOP18-109 3xOP17-114 4xOP18-100 2xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 4xOP16-119 4xOP18-113 1xOP17-112 2xOP18-116 2xOP18-117"],
 ["Vicent Strom", "sabo-op13", "12-06", "NA", "T16", "Regional", "TopCutEvent(768)", "1xOP13-004 2xOP17-084 2xOP17-086 4xOP17-080 4xOP17-082 2xOP17-083 4xOP17-087 4xOP17-095 4xOP18-092 4xOP17-089 4xEB05-047 2xOP15-088 3xOP17-119 4xOP17-093 2xST01-011 1xOP04-016 4xEB05-009"],
];

const entries = rows.map(([author, leaderSlug, monthDay, country, placement, eventType, host, text]) => {
 const cards = text.split(" ").map((item, index) => {
  const [quantity, code] = item.split("x");
  const card = catalog.get(code);
  const img = getClassicCardImage(code) ?? card?.fullUrl;
  if (!img) throw new Error(`Missing card image for ${code}`);
  return { code, count: Number(quantity), name: card?.name ?? code, img, role: index === 0 ? "Leader" : "Character" };
 });
 const authorSlug = author.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
 const slug = `${leaderSlug}-eb05-west-${monthDay}-${authorSlug}`;
 const [month, day] = monthDay.split("-");
 const date = `2026-${month}-${day}`;
 return { format: "eb05-op18", region: "west", slug, leaderSlug, deckTemplate: slug, title: `${cards[0].name} EB05 + OP18 ${eventType}`, eventName: eventType, eventType, placement, date, author, country, location: country, host, cards };
});

export const eb05WestDec06Dec10MoreDeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05WestDec06Dec10MoreEntrySeeds = entries.map(({ cards, ...entry }) => entry);
