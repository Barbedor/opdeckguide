import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Keep submitted quantities and repeated card codes unchanged.
const rows = [
 ["ichiro", "belo-betty-op05", "29", "Japan", "NA (7-2)", "Regional", "BCGFest", "1xOP05-002 4xOP05-015 4xOP06-016 3xOP05-011 4xOP05-003 4xOP05-004 4xOP05-005 1xOP07-015 4xOP13-113 3xOP15-104 4xEB05-050 4xEB05-057 4xOP17-109 3xEB05-051 2xOP18-113 2xOP13-115"],
 ["Abee", "buggy-op09", "29", "Japan", "1st (12-2)", "EGB", "BCGFest", "1xOP09-042 4xOP09-056 2xOP18-047 1xOP18-051 3xOP18-053 2xST25-002 4xST25-004 4xST25-005 4xOP16-056 4xOP09-048 3xOP16-051 4xST25-003 4xEB05-021 4xOP09-051 3xOP18-059 4xOP09-057"],
 ["Zoroto", "rocks-d-xebec-op17", "29", "Japan", "1st (8-0)", "3v3", "Sakebukuro CS(96)", "1xOP17-039 4xOP08-051 3xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 2xOP17-042 1xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["Zakki", "enel-op15-op17", "29", "Japan", "1st (7-1)", "3v3", "Sakebukuro CS(96)", "1xOP15-058 4xOP12-071 4xOP15-061 3xOP15-066 4xOP15-067 3xST10-010 2xOP09-072 1xOP15-060 4xOP15-118 1xOP13-076 4xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 4xOP05-077"],
 ["Pinoan", "law-op14-eb05", "29", "Japan", "1st Place", "Standard Battle", "Bookoff", "1xOP14-001 4xOP14-010 4xOP14-013 4xOP15-009 4xOP14-004 2xEB05-006 3xOP07-005 4xOP14-002 2xOP17-016 4xPRB02-003 4xEB05-001 4xOP14-007 2xOP14-015 2xOP14-009 3xOP17-005 4xOP14-019"],
 ["hcf777", "enel-op15-op17", "29", "Japan", "1st (8-0)", "Shop Event", "AsuCS", "1xOP15-058 4xOP12-071 4xOP15-061 4xOP15-066 4xOP15-067 3xST10-010 2xOP09-072 1xOP15-060 4xOP15-118 4xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 4xOP05-077"],
 ["ITUN", "buggy-op09", "28", "China", "1st Place", "Regional", "Bandai(450)", "1xOP09-042 4xOP09-056 2xOP18-047 2xOP18-053 2xST25-001 4xST25-002 3xST25-004 4xST25-005 1xEB05-028 4xOP16-056 4xOP09-048 1xOP16-051 2xST33-004 4xST25-003 4xEB05-021 3xOP09-051 4xOP09-057 2xOP06-058"],
 ["NA", "rocks-d-xebec-op17", "28", "China", "2nd Place", "Regional", "Bandai(450)", "1xOP17-039 4xOP08-051 4xOP17-045 4xOP17-052 4xOP17-054 4xOP17-042 2xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["ATM", "rocks-d-xebec-op17", "28", "China", "3rd Place", "Regional", "Bandai(450)", "1xOP17-039 4xOP08-051 2xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 2xOP17-042 2xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["77_polyphonica", "spandam-op18", "27", "Japan", "NA (6-1)", "2v2", "PiratesCup", "1xOP18-079 4xOP18-105 4xOP18-110 3xOP17-107 4xOP17-109 4xOP18-109 4xOP17-114 4xOP18-100 4xOP18-103 4xOP18-099 2xOP16-119 4xOP18-113 4xOP17-112 2xOP17-095 3xOP18-116"],
];

const entries = rows.map(([author, leaderSlug, day, country, placement, eventType, host, text]) => {
 const cards = text.split(" ").map((item, index) => {
  const [quantity, code] = item.split("x");
  const card = catalog.get(code);
  const img = getClassicCardImage(code) ?? card?.fullUrl;
  if (!img) throw new Error(`Missing card image for ${code}`);
  return { code, count: Number(quantity), name: card?.name ?? code, img, role: index === 0 ? "Leader" : "Character" };
 });
 const slug = `${leaderSlug}-eb05-east-nov${day}-${author.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
 return { format: "eb05-op18", region: "east", slug, leaderSlug, deckTemplate: slug, title: `${cards[0].name} EB05 + OP18 ${eventType}`, eventName: eventType, eventType, placement, date: `2026-11-${day}`, author, country, location: country, host, cards };
});

export const eb05EastNov27Nov29MoreDeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05EastNov27Nov29MoreEntrySeeds = entries.map(({ cards, ...entry }) => entry);
export const eb05EastNov27Nov29MoreLeaders = {
 "belo-betty-op05": { slug: "belo-betty-op05", code: "OP05-002", name: "Belo Betty", format: "eb05-op18", color: "Red / Black", imageSrc: "/assets/guides/Belo Betty op05.png", href: "/deck-guides/" },
};
