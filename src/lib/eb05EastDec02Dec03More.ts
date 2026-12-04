import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Keep submitted quantities exactly as provided, including repeated codes.
const rows = [
 ["Taku", "franky-op18", "12-03", "Japan", "1st Place", "EGB", "Card_oroku", "1xOP18-021 4xOP18-061 4xEB02-035 2xOP18-072 2xEB02-061 4xEB02-017 4xPRB02-005 4xOP18-027 4xOP18-034 4xOP15-078 4xOP09-078 4xOP18-075 4xOP18-076 2xOP18-077 4xOP18-078"],
 ["Kirakuna", "rp-luffy-st10", "12-03", "Japan", "1st Place", "EGB", "Corgi", "1xST10-002 4xEB05-033 2xOP05-067 2xST18-001 4xOP17-074 4xEB01-061 2xP-107 4xOP05-119 4xOP01-016 4xEB04-002 4xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["Kyohe", "enel-op15-op17", "12-03", "Japan", "1st (7-1)", "ShopEvent", "ShumaiCup", "1xOP05-098 4xOP11-106 4xOP17-107 4xOP17-109 4xOP17-111 3xOP07-107 1xOP15-113 4xEB04-058 4xOP17-114 4xOP14-104 4xOP16-119 4xOP17-112 4xOP06-115 3xOP14-118 3xEB04-059"],
 ["Yuuto", "spandam-op18", "12-03", "Japan", "1st (5-0)", "FS", "Cardshop", "1xOP18-079 4xOP18-105 4xOP18-110 4xOP17-107 4xOP17-109 4xOP18-109 4xOP17-114 4xOP18-100 4xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 4xOP18-113 3xOP17-112 1xOP18-116 1xOP18-117"],
 ["zorro_wanpi", "jinbe-op11", "12-02", "Japan", "1st (6-0)", "Pirate Party", "Cardshop", "1xOP11-021 4xOP06-025 4xOP11-030 1xST32-001 4xOP06-033 4xOP16-027 4xEB04-018 4xOP15-023 4xOP15-030 4xOP11-031 1xOP15-032 4xEB04-015 4xOP17-022 4xOP11-039 4xEB04-020"],
 ["Aqua", "rocks-d-xebec-op17", "12-02", "Japan", "1st Place", "FS", "Girafull(42)", "1xOP17-039 4xOP08-051 4xOP17-045 4xOP17-052 4xOP17-054 2xOP17-041 2xOP17-042 2xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["Oro", "luffy-op18", "12-02", "Japan", "2nd (5-0)", "FS", "Girafull(42)", "1xOP18-022 4xEB02-017 4xOP18-025 4xOP18-028 4xOP18-036 4xEB05-012 4xOP18-031 4xOP18-027 3xOP17-038 3xOP12-037 4xOP16-039 4xOP18-038 4xOP18-039 4xOP07-036"],
 ["Sho", "saint-im-gunko-op18", "12-02", "Japan", "1st Place", "SB", "Toreca_Binks", "1xOP18-060 4xOP18-084 4xOP18-085 4xOP18-083 2xOP18-088 4xOP18-119 4xOP18-093 2xOP18-093 2xEB05-034 4xOP18-064 2xOP18-065 4xOP18-095 3xOP18-096 4xOP15-078 3xOP05-077 4xOP18-097"],
 ["Reika", "saint-im-gunko-op18", "12-02", "Japan", "1st (4-0)", "SB", "Cardshop", "1xOP18-060 4xOP18-084 4xOP18-085 1xOP13-089 4xOP18-083 4xOP18-088 4xOP18-119 4xOP18-093 4xOP18-064 1xOP05-119 1xST34-004 1xOP18-065 4xOP13-098 4xOP18-095 4xOP18-096 2xOP07-076 4xOP18-097"],
 ["Hane", "franky-op18", "12-02", "Japan", "1st (7-0)", "ShopEvent", "ShumaiCup", "1xOP18-021 4xOP18-061 3xEB02-035 4xOP18-072 1xEB02-061 4xEB02-017 3xPRB02-005 4xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 2xOP18-038"],
 ["NA", "rp-luffy-st10", "12-02", "Japan", "1st Place", "ShopEvent", "Batoloco", "1xST10-002 4xEB05-033 2xOP05-067 3xST18-001 4xOP17-074 4xEB01-061 3xP-107 4xOP05-119 4xOP01-016 1xOP13-016 3xEB04-002 2xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["Momocha", "enel-op15-op17", "12-02", "Japan", "1st (5-0)", "FS", "Cardshop", "1xOP15-058 4xOP12-071 4xOP15-061 3xOP15-066 4xOP15-067 2xST10-010 1xOP09-072 2xOP12-063 2xOP10-067 4xOP15-118 1xOP13-076 4xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["Shishi", "rocks-d-xebec-op17", "12-02", "Japan", "1st (5-0)", "FS", "Cardshop", "1xOP17-039 4xOP08-051 4xOP17-045 4xOP17-052 4xOP17-054 3xOP17-042 3xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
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

export const eb05EastDec02Dec03MoreDeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05EastDec02Dec03MoreEntrySeeds = entries.map(({ cards, ...entry }) => entry);
