import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Keep submitted quantities exactly as provided, including repeated codes.
const rows = [
 ["Jiei", "law-op14-eb05", "12-13", "Japan", "1st (5-0)", "ShopEvent", "Johnny Cup(27)", "1xOP14-001 3xOP13-007 3xOP14-005 4xOP14-013 4xOP15-009 4xOP14-004 4xOP18-011 4xOP14-002 4xPRB02-003 1xOP14-016 4xEB05-001 3xOP14-007 1xOP14-015 3xOP14-009 3xOP17-005 4xOP14-019 1xST21-017"],
 ["Y0 x", "luffy-op13", "12-13", "Japan", "1st (11-1)", "Regional", "Bandai(Hiroshima)", "1xOP13-001 4xOP01-016 4xEB04-002 4xOP15-009 3xEB04-007 2xOP18-026 2xOP14-022 3xOP14-031 4xOP18-031 4xOP13-027 3xOP18-027 3xOP18-034 4xOP18-118 2xOP17-022 4xST31-005 4xOP05-038"],
 ["CALPIS", "buggy-op09", "12-13", "Japan", "2nd Place", "Regional", "Bandai(Hiroshima)", "1xOP09-042 4xOP09-056 2xOP18-047 2xOP18-051 4xOP18-053 1xOP17-054 4xOP10-045 4xST25-005 4xOP16-056 4xOP09-048 4xST25-003 4xEB05-021 3xOP09-051 4xOP18-059 4xOP09-057 2xOP09-060"],
 ["Nashiki", "teach-op09", "12-13", "Japan", "T8 (8-2)", "Regional", "Bandai(Hiroshima)", "1xOP09-081 4xOP09-089 4xOP09-095 4xOP11-083 1xOP09-091 2xOP17-095 4xOP09-086 1xPRB02-015 4xEB05-046 4xOP18-080 4xOP09-083 1xOP09-084 2xOP18-082 2xST27-003 4xOP09-093 4xOP09-096 4xOP09-099 1xOP09-098"],
 ["Mano", "luffy-ace-st30", "12-13", "Japan", "NA (7-2)", "Regional", "Bandai(Hiroshima)", "1xST30-001 4xOP01-016 2xEB04-002 4xOP12-015 4xST21-014 4xST31-001 4xEB02-017 3xPRB02-005 3xST30-012 3xOP04-016 2xOP12-018 4xST31-005 4xOP17-017 2xOP12-037 4xOP18-038 3xEB02-021"],
 ["KongRedrabbit", "luffy-op13", "12-13", "Thailand", "1st (5-0)", "Thailand Final", "Bandai", "1xOP13-001 4xOP01-016 2xEB04-002 4xEB04-007 2xST31-004 4xEB02-017 4xOP18-026 3xOP14-031 4xOP18-031 4xOP13-027 2xOP15-032 3xOP18-034 3xOP18-118 2xOP17-022 1xOP04-016 4xST31-005 4xOP05-038"],
 ["KT Wilson", "enel-op15", "12-13", "Hong Kong", "2nd (6-2)", "HK Final", "Bandai", "1xOP05-098 3xOP13-113 3xOP11-106 4xOP15-103 4xOP17-107 4xOP17-109 4xOP07-107 1xOP15-113 4xEB04-058 4xOP17-114 4xOP14-104 4xOP16-119 4xOP17-112 4xOP06-115 3xOP14-118"],
 ["Leka", "enel-op15-op17", "12-13", "Malaysia", "1st (7-0)", "FS", "BCGFest(171)", "1xOP15-058 4xOP12-071 4xOP15-061 4xOP15-066 4xOP15-067 4xST10-010 1xOP09-072 2xOP10-067 4xOP15-118 1xOP13-076 3xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["GoddogTH", "spandam-op18", "12-13", "Malaysia", "1st (12-1)", "CS", "BCGFest", "1xOP18-079 4xOP18-105 4xEB05-051 4xOP17-109 4xOP17-114 4xOP18-100 4xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 4xOP16-119 4xOP18-113 3xOP17-112 4xOP18-116 2xOP18-117"],
 ["Jeremy", "luffy-op13", "12-13", "Malaysia", "T4 (10-2)", "CS", "BCGFest", "1xOP13-001 4xOP01-016 2xEB04-002 4xEB04-007 2xST31-004 4xEB02-017 4xOP18-026 3xOP14-031 4xOP18-031 4xOP13-027 2xOP15-032 3xOP18-034 3xOP18-118 2xOP17-022 1xOP04-016 4xST31-005 4xOP05-038"],
 ["Mokuzon", "sugar-op10", "12-13", "Malaysia", "T16 (7-3)", "CS", "BCGFest", "1xOP10-003 4xOP10-065 4xOP10-072 4xOP18-071 3xOP10-071 4xEB05-004 4xOP09-004 2xOP13-076 4xOP15-078 4xEB05-040 4xOP07-076 4xOP14-078 1xOP18-076 2xST10-015 2xOP12-018 4xOP10-018"],
 ["Kou", "moria-op14", "12-13", "Japan", "1st (5-0)", "EGB", "Tomakomai", "1xOP14-080 4xOP06-091 1xOP14-089 1xOP06-090 4xEB05-043 4xPRB02-013 4xOP14-102 4xOP14-100 1xOP14-109 4xOP17-109 4xOP14-110 4xOP14-111 1xOP15-113 1xEB05-052 1xEB04-058 4xOP14-104 4xOP14-112 3xEB05-049 1xOP14-118"],
 ["xlem", "sabo-op13", "12-13", "Philippines", "1st (4-0)", "EGB", "Aqua Card Games", "1xOP13-004 2xOP17-084 4xOP17-080 1xOP17-081 4xOP17-082 1xOP17-083 4xOP17-087 4xOP17-095 3xOP18-092 2xEB05-046 4xEB05-047 4xOP17-089 3xOP15-088 3xOP17-119 3xOP17-093 2xST01-011 2xEB04-007 4xEB05-009"],
 ["Kyohe", "enel-op15", "12-12", "Japan", "1st Place", "SB", "CK_mizonokuchi", "1xOP05-098 3xOP11-106 4xOP15-103 4xOP17-107 4xOP17-109 4xOP07-107 1xOP15-113 4xEB04-058 4xOP17-114 4xOP14-104 4xOP16-119 4xOP17-112 4xOP06-115 3xOP14-118 3xEB04-059"],
 ["wnwn_sp", "enel-op15", "12-12", "Japan", "1st (4-0)", "EGB", "Big Horn", "1xOP05-098 2xOP13-113 2xOP11-106 4xOP15-103 4xOP17-107 4xOP17-109 4xOP07-107 1xOP15-113 4xEB04-058 4xOP17-114 4xOP14-104 3xOP16-119 4xOP17-112 4xOP06-115 3xOP14-118 3xEB04-059"],
 ["Teto", "mihawk-p163", "12-12", "Japan", "1st (6-2)", "Pirate Party", "Cardshop", "1xP-163 4xOP07-022 4xOP12-034 4xST32-001 4xOP06-033 4xOP12-023 4xST32-002 4xOP17-031 4xOP13-031 2xOP14-119 3xOP17-022 2xOP01-055 3xOP06-038 1xOP12-037 2xOP14-037 2xOP14-038 3xOP14-039"],
 ["Hideyoshi", "franky-op18", "12-12", "Japan", "1st (5-0)", "ShopEvent", "Cardshop", "1xOP18-022 4xEB02-017 4xOP17-023 4xOP18-036 4xEB05-012 1xOP15-024 4xOP18-031 4xOP18-027 2xOP18-034 1xOP18-029 4xOP18-118 3xOP17-038 4xOP12-037 2xOP16-039 4xOP18-038 4xOP18-039 1xEB02-021"],
 ["Saitoh", "teach-op09", "12-12", "Japan", "1st (4-0)", "FS", "Cardshop", "1xOP09-081 4xOP09-089 4xOP09-095 4xOP11-083 3xOP17-095 4xOP09-086 3xEB05-046 4xOP18-080 1xOP09-084 4xOP10-082 4xST27-003 4xOP09-093 4xOP09-096 4xOP09-099 1xOP09-097 2xOP09-098"],
 ["Dinorobong Tubo", "teach-op09", "12-12", "Philippines", "1st (5-0)", "FS", "Forge Northpoint", "1xOP09-081 4xOP09-089 4xOP09-095 3xOP11-083 1xOP09-091 3xOP17-095 4xOP09-086 2xOP10-086 2xEB05-046 4xOP18-080 4xOP09-083 1xOP09-084 4xST27-003 4xOP09-093 4xOP09-096 4xOP09-099 2xOP09-098"],
 ["Kokotarou", "luffy-st14", "12-12", "Japan", "1st (8-0)", "Pirate Party", "Cardshop", "1xST14-001 4xOP17-084 4xOP15-085 4xOP17-080 4xOP17-082 1xOP17-083 1xOP17-090 4xOP17-095 2xOP18-092 4xEB05-047 4xOP15-088 4xOP17-119 3xOP15-092 3xOP17-093 2xOP15-096 4xOP02-117 1xOP17-096 1xOP17-098"],
 ["Punimochi", "crocodile-op14", "12-12", "Japan", "1st (5-0)", "FS", "Cardshop", "1xOP14-079 4xOP14-083 4xOP14-087 3xEB05-044 4xEB05-045 4xOP17-095 4xOP14-091 1xOP14-093 3xP-149 4xOP14-090 1xOP14-094 4xOP14-084 4xOP15-092 4xOP14-120 4xOP14-096 2xOP14-099"],
 ["Kame", "franky-op18", "12-12", "Japan", "1st Place", "FS", "HobbyShop", "1xOP18-021 2xOP15-069 4xOP18-061 2xST18-004 4xEB02-035 2xEB02-061 4xEB02-017 4xOP18-027 4xOP18-034 4xOP15-078 4xEB02-041 4xOP18-075 4xOP18-076 4xOP18-077 4xOP18-078"],
 ["saijyaku", "spandam-op18", "12-12", "Japan", "1st (4-0)", "FS", "Seagull", "1xOP18-079 4xOP18-105 4xEB05-051 4xOP17-109 4xOP17-114 4xOP18-100 4xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 4xOP16-119 4xOP18-113 3xOP17-112 4xOP18-116 2xOP18-117"],
 ["Puttichai", "rocks-d-xebec-op17", "12-12", "Thailand", "1st (10-0)", "EGB", "TCG Nexus", "1xOP17-039 3xOP08-051 4xOP17-045 4xOP17-052 4xOP17-054 1xOP16-056 3xOP17-042 3xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["Yuchan", "sabo-op13", "12-12", "Japan", "1st Place", "FS", "DragonStar(23)", "1xOP13-004 3xOP17-084 4xOP17-080 4xOP17-082 1xOP17-083 4xOP17-087 4xOP17-095 4xOP18-092 2xOP18-086 4xEB05-047 4xOP17-089 2xOP15-088 4xOP17-119 3xOP17-093 2xST01-011 1xOP04-016 4xEB05-009"],
 ["pironekogift", "saint-im-gunko-op18", "12-11", "Japan", "1st Place", "FS", "Cardshop", "1xOP18-060 4xOP18-084 4xOP18-085 4xOP18-083 1xOP13-091 4xOP18-088 4xOP18-119 4xOP18-093 1xOP18-093 4xOP18-064 4xOP16-065 4xOP18-065 4xOP18-095 4xOP18-096 4xOP18-097"],
 ["Saika", "teach-op09", "12-11", "Japan", "1st (4-0)", "EGB", "Cardshop", "1xOP09-081 4xOP09-089 4xOP09-095 3xOP11-083 3xOP17-095 4xOP09-086 4xEB05-046 4xOP18-080 4xOP09-083 2xOP18-082 4xST27-003 4xOP09-093 4xOP09-096 4xOP09-099 2xOP09-098"],
 ["Sakanoko", "spandam-op18", "12-11", "Japan", "1st Place", "SB", "CK_mizonokuchi", "1xOP18-079 4xOP18-105 4xEB05-051 4xOP17-109 4xOP17-114 4xOP18-100 4xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 4xOP16-119 4xOP18-113 3xOP17-112 4xOP18-116 2xOP18-117"],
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
 const slug = `${leaderSlug}-eb05-east-${monthDay}-${authorSlug}`;
 const [month, day] = monthDay.split("-");
 const date = `2026-${month}-${day}`;
 return { format: "eb05-op18", region: "east", slug, leaderSlug, deckTemplate: slug, title: `${cards[0].name} EB05 + OP18 ${eventType}`, eventName: eventType, eventType, placement, date, author, country, location: country, host, cards };
});

export const eb05EastDec11Dec13DeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05EastDec11Dec13EntrySeeds = entries.map(({ cards, ...entry }) => entry);
