import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Keep submitted quantities exactly as provided, including repeated codes.
const rows = [
 ["Rassan", "saint-im-gunko-op18", "12-09", "Japan", "1st (4-0)", "ShopEvent", "Cardshop", "1xOP18-060 4xOP18-084 4xOP18-085 1xOP13-089 4xOP18-083 1xOP13-091 4xOP18-088 4xOP18-119 4xOP18-093 2xOP18-093 2xEB05-034 4xOP18-064 4xOP18-065 4xOP18-095 4xOP18-096 4xOP18-097"],
 ["NA", "law-op14-eb05", "12-09", "Japan", "1st Place", "SB", "BINKS", "1xOP14-001 4xOP14-010 4xOP14-013 3xOP14-004 4xOP14-011 3xEB05-006 4xOP18-011 4xOP14-002 4xPRB02-003 1xOP14-016 4xEB05-001 2xOP14-015 3xOP14-009 1xOP09-118 3xOP17-005 1xOP14-018 4xOP14-019 1xST21-017"],
 ["Arakarasu", "franky-op18", "12-09", "Japan", "1st (4-0)", "SB", "CardDomino", "1xOP18-021 2xOP15-069 4xOP18-061 4xOP18-072 4xEB02-017 4xOP18-031 4xOP18-034 3xOP18-029 4xOP18-118 4xOP15-078 3xOP18-075 4xOP18-076 4xOP18-077 4xOP18-078 2xOP18-038"],
 ["nahu", "nico-robin-eb05", "12-09", "Japan", "1st (4-0)", "FS", "Fullcomp", "1xEB05-010 4xOP09-106 4xOP13-113 3xEB05-050 3xEB05-057 4xOP17-109 3xOP12-112 3xEB05-052 2xEB04-058 4xEB05-055 4xOP17-114 2xOP17-112 4xOP18-031 4xEB05-016 4xOP17-022 2xOP14-118"],
 ["Sheep_not", "buggy-op09", "12-09", "Japan", "1st (5-0)", "EGB", "Girafull(44)", "1xOP09-042 4xOP09-056 2xOP18-051 4xOP18-053 1xOP17-054 4xOP10-045 4xST25-002 2xST25-005 4xOP16-056 4xOP09-048 4xST25-003 4xEB05-021 3xOP09-051 4xOP18-059 4xOP09-057 2xOP09-060"],
 ["Morimori", "buggy-op09", "12-09", "Japan", "1st Place", "FS", "Corgi(22)", "1xOP09-042 4xOP09-056 2xOP18-051 4xOP18-053 2xOP17-054 4xST25-002 4xST25-005 4xOP16-056 4xOP09-048 4xST25-003 4xEB05-021 4xOP09-051 4xOP18-059 4xOP09-057 2xOP16-058"],
 ["Renren", "franky-op18", "12-08", "Japan", "1st (5-0)", "FS", "Cardshop", "1xOP18-021 4xOP18-061 3xEB02-035 4xOP18-072 4xEB02-017 3xPRB02-005 4xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 3xOP18-038"],
 ["Shishi", "saint-im-gunko-op18", "12-08", "Japan", "1st (4-0)", "FS", "Cardshop", "1xOP18-060 4xOP18-084 4xOP18-085 4xOP18-083 4xOP18-088 4xOP18-119 4xOP18-093 1xOP18-093 3xOP17-074 4xOP18-064 4xOP18-095 4xOP18-096 3xOP15-078 3xOP05-077 4xOP18-097"],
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

export const eb05EastDec08Dec09DeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05EastDec08Dec09EntrySeeds = entries.map(({ cards, ...entry }) => entry);
