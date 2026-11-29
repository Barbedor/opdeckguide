import { buildCardIndex, getClassicCardImage } from "./cards";
import { cardNames } from "./cardNames";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Preserve the submitted quantities, including repeated codes.
const rows = [
 ["tamagoegg", "luffy-op13", "28", "3rd (6-1)", "Shop Event", "AsuCS", "1xOP13-001 4xOP01-016 4xEB04-002 2xEB04-007 2xST31-004 4xEB02-017 4xOP18-026 2xOP14-031 4xOP18-031 4xOP13-027 2xOP18-027 2xOP15-032 2xOP18-034 4xOP18-118 2xOP04-016 4xST31-005 4xOP05-038"],
 ["Mayonyudo", "luffy-op13", "28", "1st (5-0)", "FS", "Cardshop", "1xOP13-001 3xOP01-016 4xEB04-002 3xEB04-007 1xEB02-017 2xOP17-023 3xOP18-026 4xOP14-031 4xOP18-031 4xOP13-027 2xOP13-118 2xOP15-032 4xOP18-034 3xOP18-118 4xST31-005 4xOP05-038 2xOP08-036 1xEB02-021"],
 ["Kotarou", "law-op14-eb05", "28", "1st Place", "EGB", "DragonStar(22)", "1xOP14-001 1xOP13-007 4xOP14-013 4xOP14-004 4xEB05-006 4xOP14-002 3xOP17-016 4xPRB02-003 4xOP14-014 1xOP14-016 4xEB05-001 4xOP14-007 2xOP09-009 3xOP14-009 4xOP17-005 4xOP14-019"],
 ["Kaya", "rocks-d-xebec-op17", "28", "1st Place", "EGB", "Preyz(17)", "1xOP17-039 4xOP08-051 4xOP17-045 4xOP17-052 4xOP17-054 3xOP17-042 3xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["NH", "rocks-d-xebec-op17", "28", "1st Place", "EGB", "DragonStar", "1xOP17-039 4xOP08-051 4xOP17-045 4xOP17-052 4xOP17-054 2xOP17-041 2xOP17-042 1xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056 1xOP06-058"],
 ["Yosuke", "buggy-op09", "28", "2nd (6-1)", "5vs5", "BlackArmCup", "1xOP09-042 4xOP09-056 2xOP18-047 4xOP18-051 4xST25-001 4xST25-002 4xST25-005 4xOP16-056 4xOP09-048 2xOP12-049 4xST25-003 4xEB05-021 4xOP09-051 2xOP18-059 4xOP09-057"],
 ["Cauliflower", "rp-luffy-st10", "28", "1st Place", "Standard Battle", "Overseas", "1xST10-002 4xEB05-033 4xOP05-067 1xST18-001 4xOP17-074 4xEB01-061 3xP-107 3xOP05-119 4xOP01-016 4xEB04-002 3xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["itocco", "franky-op18", "28", "1st (5-0)", "EGB", "BandaiFest", "1xOP18-021 1xOP09-069 2xOP18-070 4xOP18-061 4xOP08-067 2xOP18-066 4xOP18-072 2xEB02-061 4xEB02-017 2xOP18-027 4xOP18-034 3xOP18-118 2xOP09-078 3xOP18-075 4xOP18-076 4xOP18-077 4xOP18-078 1xOP12-037"],
 ["Ren", "rosinante-op12", "28", "1st (5-0)", "EGB", "BandaiFest", "1xOP12-061 4xOP16-064 3xST10-010 4xP-093 4xEB04-038 4xOP16-065 2xOP12-108 4xP-088 4xEB04-058 3xOP17-114 4xOP15-078 4xEB05-040 4xOP16-078 2xOP09-077 4xOP12-115"],
 ["Akubi", "rp-luffy-st10", "28", "1st (5-0)", "EGB", "BandaiFest", "1xST10-002 4xEB05-033 2xST18-001 4xOP17-074 4xEB01-061 4xP-107 4xOP05-119 4xOP01-016 4xEB04-002 4xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["NA", "spandam-op18", "27", "1st Place", "Standard Battle", "BINKS", "1xOP18-079 4xOP13-113 4xOP18-105 4xEB05-051 4xOP17-109 2xEB04-058 4xOP18-109 4xOP17-114 4xOP18-100 4xOP18-103 1xOP18-098 2xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 4xOP18-113 3xOP17-112 1xOP18-116 1xOP18-117"],
 ["Jeep", "kaido-op17", "27", "1st (5-0)", "EGB", "Cardshop", "1xOP17-058 4xEB04-032 4xEB05-037 4xOP15-069 1xOP17-075 4xOP17-073 4xOP17-074 4xEB04-031 4xEB04-030 4xOP17-061 3xOP17-065 2xOP01-094 2xOP13-076 4xOP15-078 2xOP17-076 4xOP07-077"],
 ["R", "rocks-d-xebec-op17", "27", "1st (6-1)", "Shop Event", "TenryuCup", "1xOP17-039 4xOP08-051 4xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 1xOP17-042 1xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["kaz", "rocks-d-xebec-op17", "27", "1st (4-0)", "FS", "Cardshop", "1xOP17-039 4xOP08-051 4xOP17-045 4xOP17-052 4xOP17-054 1xEB05-028 4xOP17-042 1xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["Pandorobou", "enel-op15-op17", "27", "1st Place", "Standard Battle", "CK_mizonokuchi", "1xOP15-058 4xOP12-071 4xOP15-061 3xOP15-066 4xOP15-067 1xST10-010 1xOP09-072 2xOP12-063 2xOP10-067 1xOP18-064 4xOP15-118 1xOP13-076 4xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["Kusu", "franky-op18", "27", "1st Place", "Standard Battle", "saisaikokubu(16)", "1xOP18-021 2xOP09-069 4xOP18-061 4xOP08-067 4xOP18-072 2xEB02-061 3xEB02-017 4xOP18-027 4xOP18-034 3xOP18-118 3xOP09-078 4xOP18-075 4xOP18-076 4xOP18-077 4xOP18-078 1xOP18-038"],
 ["Dofi", "luffy-op16", "26", "1st Place", "Standard Battle", "cardshop Starch", "1xOP16-022 4xOP16-034 3xST30-014 2xOP16-026 2xOP16-032 4xOP16-054 4xOP16-055 4xEB05-025 4xOP16-045 4xOP16-056 2xEB05-028 4xOP16-048 4xOP16-042 4xOP16-042 4xOP16-038 1xOP06-058"],
 ["136", "yamato-op16", "26", "1st Place", "Pirate Party", "cardshop Starch", "1xOP16-079 4xOP16-091 4xOP16-092 4xOP16-087 2xOP16-088 2xOP16-095 4xEB05-042 4xEB05-046 4xOP16-082 3xOP16-084 4xOP16-098 4xOP16-096 4xOP16-097 3xOP16-085 4xOP16-099"],
 ["Maru", "rocks-d-xebec-op17", "25", "1st Place", "Standard Battle", "FiveCards", "1xOP17-039 3xOP08-051 2xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 4xOP17-042 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 1xOP13-042 4xOP17-118 4xOP17-055 4xOP17-056"],
];
const entries = rows.map(([author, leaderSlug, day, placement, eventType, host, text]) => {
 const cards = text.split(" ").map((item, index) => {
  const [quantity, code] = item.split("x");
  const card = catalog.get(code);
  const img = getClassicCardImage(code) ?? card?.fullUrl;
  if (!img) throw new Error(`Missing card image for ${code}`);
  return { code, count: Number(quantity), name: cardNames[code] ?? card?.name ?? code, img, role: index === 0 ? "Leader" : "Character" };
 });
 const slug = `${leaderSlug}-eb05-east-nov${day}-${author.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
 return { format: "eb05-op18", region: "east", slug, leaderSlug, deckTemplate: slug, title: `${cards[0].name} EB05 + OP18 ${eventType}`, eventName: eventType, eventType, placement, date: `2026-11-${day}`, author, country: "Japan", location: "Japan", host, cards };
});
export const eb05EastNov25Nov28DeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05EastNov25Nov28EntrySeeds = entries.map(({ cards, ...entry }) => entry);
