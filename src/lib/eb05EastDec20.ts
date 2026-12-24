import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
const rows = [
 ["gacaha2","mr0-st38","Japan","1st Place","SB","Cardshop","1xST38-001 4xOP14-087 4xOP17-095 4xOP14-091 2xOP14-086 3xOP14-084 2xST38-008 4xOP14-120 2xOP18-047 4xOP16-056 4xEB01-027 4xOP18-050 4xOP14-096 3xOP14-099 2xST38-016 4xOP18-059"],
 ["Shita","nami-p117","Japan","1st Place","EGB","DragonStar(22)","1xP-117 4xOP03-044 4xOP04-041 4xOP09-050 4xOP03-048 4xOP03-050 4xOP04-050 2xEB03-023 4xEB03-028 4xOP03-047 4xOP03-054 4xOP03-055 4xEB05-030 4xOP03-056"],
 ["24hoshiiii","franky-op18","Taiwan","1st (7-1)","Taiwan Final","Bandai","1xOP18-021 4xOP18-061 1xEB01-033 3xEB02-035 3xOP18-072 1xEB02-061 4xEB02-017 3xPRB02-005 2xOP18-031 4xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078"],
 ["NA","sabo-op13","Taiwan","1st (12-1)","CS","BCGFest","1xOP13-004 2xOP17-084 4xOP17-080 2xOP17-081 4xOP17-082 4xOP17-087 4xOP17-095 4xOP18-092 2xEB05-046 4xEB05-047 4xOP17-089 2xOP15-088 3xOP17-119 3xOP17-093 2xOP01-016 2xEB05-006 2xEB04-007 2xOP04-016"],
 ["Ys26967569","rosinante-op12","Taiwan","T16 (7-3)","CS","BCGFest","1xOP12-061 4xOP16-064 2xEB05-034 3xST10-010 4xP-093 4xEB04-038 4xOP16-065 4xOP12-108 4xP-088 4xEB04-058 1xEB03-062 4xOP15-078 4xEB05-040 4xOP16-078 4xOP12-115"],
 ["TwoPair","franky-op18","Philippines","1st (5-1)","PH Final","Bandai","1xOP18-021 1xOP18-070 4xOP18-061 4xOP08-067 3xOP18-072 4xEB02-017 4xOP18-027 4xOP18-034 2xOP18-029 2xOP18-118 3xOP15-078 3xOP09-078 2xOP18-075 4xOP18-076 4xOP18-077 4xOP18-078 2xOP18-038"],
];

const entries = rows.map(([author, leaderSlug, country, placement, eventType, host, text]) => {
 const cards = text.split(" ").map((item, index) => {
  const [quantity, code] = item.split("x");
  const card = catalog.get(code);
  const img = getClassicCardImage(code) ?? card?.fullUrl;
  if (!img) throw new Error(`Missing card image for ${code}`);
  return { code, count: Number(quantity), name: card?.name ?? code, img, role: index === 0 ? "Leader" : "Character" };
 });
 const authorSlug = author.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
 const slug = `${leaderSlug}-eb05-east-12-20-${authorSlug}`;
 return { format: "eb05-op18", region: "east", slug, leaderSlug, deckTemplate: slug, title: `${cards[0].name} EB05 + OP18 ${eventType}`, eventName: eventType, eventType, placement, date: "2026-12-20", author, country, location: country, host, cards };
});

export const eb05EastDec20DeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05EastDec20EntrySeeds = entries.map(({ cards, ...entry }) => entry);
