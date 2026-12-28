import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
const rows = [
 ["Yadan","mr0-st38","26","1st Place","ShopEvent","GamenBar","1xST38-001 3xOP05-082 4xOP14-087 3xOP15-090 4xOP14-091 2xST38-010 2xOP14-086 4xST38-008 3xOP14-120 2xOP16-056 4xEB01-027 1xOP18-050 1xST33-004 2xOP18-046 3xOP07-096 3xOP14-096 4xOP14-099 2xST38-016 3xOP18-059"],
 ["Koki","saint-im-gunko-op18","26","1st Place","FS","fcjohnny_game(13)","1xOP18-060 4xOP18-084 4xOP18-085 4xOP18-083 1xOP13-091 4xOP18-088 4xOP18-119 4xOP18-093 1xOP18-093 2xEB05-034 4xOP18-064 2xOP14-069 1xOP18-065 4xOP18-095 4xOP18-096 3xOP15-078 4xOP18-097"],
 ["Kurage","teach-op09","25","1st Place","FS","front_card(14)","1xOP09-081 4xOP09-089 4xOP09-095 4xOP11-083 1xOP09-091 2xOP17-095 4xOP09-086 1xOP10-086 2xEB05-046 4xOP18-080 4xOP10-082 2xOP18-082 2xST27-003 3xOP15-092 4xOP09-093 4xOP09-096 4xOP09-099 1xOP09-098"],
 ["NB","rocks-d-xebec-op17","25","1st Place","EGB","Corgi","1xOP17-039 4xOP08-051 4xOP17-045 4xOP17-052 4xOP17-054 4xOP17-042 2xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["mayoonepi","luffy-st37","24","1st (4-0)","SB","Cardshop","1xST37-001 4xOP13-012 4xOP18-015 4xOP18-011 4xOP18-006 4xOP18-008 2xOP18-013 4xST37-007 4xST37-009 2xST37-014 4xST37-013 4xEB03-024 2xST37-012 4xEB04-025 4xST37-015"],
 ["KC","mr0-st38","22","1st (4-0)","SB","BinksCup","1xST38-001 4xOP05-082 4xOP14-087 4xOP17-095 4xOP14-091 3xST38-010 2xOP14-084 2xST38-008 2xOP14-120 1xOP09-056 1xOP18-047 3xOP16-056 4xEB01-027 1xOP18-050 2xOP18-046 2xOP07-096 3xOP14-096 4xOP14-099 1xST38-016 3xOP18-059"],
];

const entries = rows.map(([author, leaderSlug, day, placement, eventType, host, text]) => {
 const cards = text.split(" ").map((item, index) => {
  const [quantity, code] = item.split("x");
  const card = catalog.get(code);
  const img = getClassicCardImage(code) ?? card?.fullUrl;
  if (!img) throw new Error(`Missing card image for ${code}`);
  return { code, count: Number(quantity), name: card?.name ?? code, img, role: index === 0 ? "Leader" : "Character" };
 });
 const slug = `${leaderSlug}-eb05-east-12-${day}-${author.toLowerCase()}`;
 return { format: "eb05-op18", region: "east", slug, leaderSlug, deckTemplate: slug, title: `${cards[0].name} EB05 + OP18 ${eventType}`, eventName: eventType, eventType, placement, date: `2026-12-${day}`, author, country: "Japan", location: "Japan", host, cards };
});

export const eb05EastDec22Dec26DeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05EastDec22Dec26EntrySeeds = entries.map(({ cards, ...entry }) => entry);
