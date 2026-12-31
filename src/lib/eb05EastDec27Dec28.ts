import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));

// Keep the submitted quantities exactly as provided.
const rows = [
 ["YOU","mr0-st38","28","Japan","1st Place","SB","FiveCard","1xST38-001 4xOP05-082 4xOP14-087 4xOP17-095 2xOP14-091 4xST38-010 2xOP14-086 4xST38-008 2xOP14-120 2xOP16-056 4xEB01-027 2xOP18-050 2xOP18-046 2xOP14-096 4xOP14-099 4xST38-016 4xOP18-059"],
 ["Doru","rocks-d-xebec-op17","28","Japan","1st Place","ShopEvent","ShumaiCup","1xOP17-039 2xOP08-051 4xOP17-045 4xOP17-052 4xOP17-054 2xOP17-042 4xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056 2xEB02-031"],
 ["Hiro","mr0-st38","27","Japan","1st (4-0)","FS","WonderGOO","1xST38-001 3xOP05-082 4xOP14-087 3xOP15-090 3xOP17-095 4xOP14-091 1xST38-010 1xOP14-086 4xST38-008 2xOP14-120 2xOP18-054 2xOP16-056 4xEB01-027 2xOP18-050 1xOP18-046 3xOP14-096 4xOP14-099 2xEB05-048 1xST38-016 4xOP18-059"],
 ["Dark J","saint-im-gunko-op18","27","China","1st (9-1)","CN Final","Bandai","1xOP18-060 4xOP18-084 4xOP18-085 4xOP18-083 3xOP18-088 4xOP18-119 4xOP18-093 1xEB05-034 4xOP18-064 3xOP18-065 4xOP18-095 4xOP18-096 4xOP15-078 2xOP05-077 1xOP07-076 4xOP18-097"],
 ["fatsheep","franky-op18","27","China","2nd (8-1)","CN Final","Bandai","1xOP18-021 4xOP18-061 1xEB01-033 3xEB02-035 2xOP18-072 4xEB02-017 2xPRB02-005 2xOP18-031 4xOP18-027 4xOP18-034 4xOP15-078 4xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 2xOP18-038"],
 ["Hinode","spandam-op18","27","Japan","1st Place","FS","DragonStar","1xOP18-079 4xOP18-105 3xEB05-051 4xOP17-109 2xOP18-109 4xOP17-114 4xOP18-100 4xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 3xOP16-119 4xOP18-113 3xOP17-112 4xOP18-116 2xOP18-117"],
 ["Amu","boa-hancock-op16","27","Japan","3rd (7-0)","TeamBattle","Cardshop","1xOP14-041 4xEB05-057 4xOP17-109 4xOP14-114 3xOP16-111 4xEB04-058 4xOP16-113 4xOP12-119 4xOP14-105 4xOP14-107 4xOP14-108 4xOP14-112 1xEB05-028 4xOP14-118 1xOP07-056 1xOP07-057"],
 ["Oliver","rocks-d-xebec-op17","27","China","1st (8-0)","EGB","BCGFest","1xOP17-039 4xOP08-051 4xOP17-045 4xOP17-052 4xOP17-054 3xOP17-042 3xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
];

const entries = rows.map(([author, leaderSlug, day, country, placement, eventType, host, text]) => {
 const cards = text.split(" ").map((item, index) => {
  const [quantity, code] = item.split("x");
  const card = catalog.get(code);
  const img = getClassicCardImage(code) ?? card?.fullUrl;
  if (!img) throw new Error("Missing card image for " + code);
  return { code, count: Number(quantity), name: card?.name ?? code, img, role: index === 0 ? "Leader" : "Character" };
 });
 const authorSlug = author.toLowerCase().replace(/[^a-z0-9]+/g, "-");
 const slug = leaderSlug + "-eb05-east-12-" + day + "-" + authorSlug;
 return { format: "eb05-op18", region: "east", slug, leaderSlug, deckTemplate: slug, title: cards[0].name + " EB05 + OP18 " + eventType, eventName: eventType, eventType, placement, date: "2026-12-" + day, author, country, location: country, host, cards };
});

export const eb05EastDec27Dec28DeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05EastDec27Dec28EntrySeeds = entries.map(({ cards, ...entry }) => entry);
