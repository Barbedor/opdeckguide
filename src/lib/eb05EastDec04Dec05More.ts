import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Preserve the submitted quantities and repeated codes exactly.
const rows = [
 ["Masayan", "enel-op15-op17", "12-05", "Japan", "1st (5-0)", "FS", "Cardshop", "1xOP15-058 4xOP12-071 4xOP15-061 4xOP15-066 4xOP15-067 1xST10-010 2xOP09-072 1xOP10-067 1xOP15-060 4xOP15-118 1xOP13-076 4xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077 1xOP09-077"],
 ["juka", "spandam-op18", "12-05", "Japan", "2nd (7-0)", "3vs3", "Cardshop", "1xOP18-079 4xOP18-105 2xOP17-107 4xOP17-109 2xEB04-058 4xOP18-109 4xOP17-114 4xOP18-100 4xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 2xOP16-119 4xOP18-113 3xOP17-112 2xOP18-116 2xOP18-117"],
 ["Sakuya", "shirahoshi-op11", "12-05", "Japan", "1st (4-0)", "ShopEvent", "NoriCup", "1xOP11-022 4xOP17-109 4xEB02-055 4xOP11-107 4xOP16-108 4xOP17-114 4xEB05-014 3xOP06-033 1xOP11-028 4xEB04-018 4xEB04-016 4xEB04-011 1xST16-004 1xOP18-118 3xOP17-022 1xOP11-115 4xEB05-020"],
 ["Moises Ong", "luffy-op13", "12-04", "PH", "1st (5-0)", "EGB", "Anime Point", "1xOP13-001 4xOP01-016 2xEB04-002 4xST21-003 4xEB04-007 4xEB02-017 4xOP14-031 4xOP18-031 4xOP13-027 2xOP15-032 4xOP18-034 4xOP18-118 2xOP04-016 4xST31-005 4xOP05-038"],
 ["Jaka", "rp-luffy-st10", "12-04", "Japan", "1st Place", "EGB", "Tsutaya", "1xST10-002 4xEB05-033 2xOP05-067 3xST18-001 4xOP17-074 4xEB01-061 3xP-107 4xOP05-119 4xOP01-016 4xEB04-002 2xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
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

export const eb05EastDec04Dec05MoreDeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05EastDec04Dec05MoreEntrySeeds = entries.map(({ cards, ...entry }) => entry);
