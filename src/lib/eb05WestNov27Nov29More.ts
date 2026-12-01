import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Preserve the submitted quantities and repeated codes.
const rows = [
 ["Ninja1k", "franky-op18", "29", "Europe", "1st (14-1)", "Regional", "VictoryRoad(1536)", "1xOP18-021 4xOP18-061 4xEB02-035 2xEB02-061 4xEB02-017 4xPRB02-005 4xOP18-027 4xOP18-034 4xOP15-078 4xOP09-078 4xOP18-075 4xOP18-076 4xOP18-078 4xOP18-038"],
 ["Nathan Fong", "rp-luffy-st10", "29", "Europe", "T4", "Regional", "VictoryRoad(1536)", "1xST10-002 4xEB05-033 1xOP05-067 4xST18-001 4xOP17-074 4xEB01-061 2xP-107 4xOP05-119 4xOP01-016 2xOP13-016 3xEB04-002 2xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["Santos", "buggy-op09", "29", "Europe", "T8", "Regional", "VictoryRoad", "1xOP09-042 4xOP09-056 2xOP18-051 2xOP18-053 2xOP17-054 4xST25-002 4xST25-004 4xST25-005 4xOP16-056 4xOP09-048 2xOP16-051 1xP-084 4xST25-003 4xEB05-021 3xOP09-051 2xOP18-059 4xOP09-057"],
 ["KDZ Millan", "buggy-op09", "29", "Europe", "T8", "Regional", "VictoryRoad", "1xOP09-042 4xOP09-056 3xOP18-047 3xOP18-051 3xST25-001 4xST25-002 4xST25-005 4xOP16-056 4xOP09-048 1xP-084 4xST25-003 4xEB05-021 4xOP09-051 2xOP18-059 4xOP09-057 2xOP09-060"],
 ["AngeloT", "rocks-d-xebec-op17", "29", "Europe", "T16", "Regional", "VictoryRoad", "1xOP17-039 4xOP08-051 4xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 2xOP17-042 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["Motzos", "rp-luffy-st10", "29", "Europe", "T16", "Regional", "VictoryRoad(1536)", "1xST10-002 4xEB05-033 2xOP05-067 3xST18-001 4xOP17-074 4xEB01-061 1xP-107 4xOP05-119 4xOP01-016 4xEB04-002 3xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 1xOP08-076 4xST31-005"],
 ["MaGe", "nico-robin-eb05", "29", "Europe", "T16", "Regional", "VictoryRoad(1536)", "1xEB05-010 4xOP09-106 3xOP13-113 3xEB05-050 3xEB05-057 4xOP17-109 3xOP12-112 3xEB05-052 2xEB04-058 4xEB05-055 3xOP17-114 1xOP17-112 2xEB04-018 3xOP18-031 2xOP13-031 3xEB05-016 3xOP17-022 4xOP14-118"],
 ["Mufasa", "enel-op15-op17", "29", "Europe", "T32", "Regional", "VictoryRoad(1536)", "1xOP15-058 4xOP12-071 4xOP15-061 3xOP15-066 4xOP15-067 2xST10-010 1xOP09-072 2xOP12-063 1xOP10-067 1xOP18-064 4xOP15-118 1xOP13-076 4xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["Sergio Miedes", "buggy-op09", "29", "Europe", "T32", "Regional", "VictoryRoad", "1xOP09-042 4xOP09-056 2xOP18-051 2xOP18-053 2xOP17-054 4xST25-002 4xST25-004 4xST25-005 4xOP16-056 4xOP09-048 2xOP16-051 1xP-084 4xST25-003 4xEB05-021 3xOP09-051 2xOP18-059 4xOP09-057"],
 ["__rolas", "spandam-op18", "29", "Europe", "NA (7-2)", "Regional", "VictoryRoad(1536)", "1xOP18-079 4xOP18-105 3xOP18-108 4xOP17-109 2xEB04-058 4xOP18-109 4xOP18-100 4xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 4xOP16-119 4xOP18-113 2xOP17-095 2xOP18-116 2xOP18-115 2xOP18-117"],
 ["Hendrok", "nico-robin-eb05", "29", "Europe", "NA (16-3)", "EGB", "VictoryRoad", "1xEB05-010 4xOP09-106 3xOP13-113 3xEB05-050 3xEB05-057 4xOP17-109 3xOP12-112 3xEB05-052 2xEB04-058 4xEB05-055 3xOP17-114 1xOP17-112 2xEB04-018 3xOP18-031 2xOP13-031 3xEB05-016 3xOP17-022 4xOP14-118"],
 ["Andrea Zanotti", "enel-op15-op17", "29", "Europe", "T8 (8-1)", "EGB", "VictoryRoad", "1xOP15-058 4xOP12-071 4xOP15-061 2xOP15-066 4xOP15-067 4xOP15-071 4xST10-010 1xOP09-072 1xOP10-067 1xOP07-064 3xOP15-118 3xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["Roberto Scuderi", "rocks-d-xebec-op17", "29", "Europe", "T8 (8-1)", "EGB", "VictoryRoad", "1xOP17-039 3xOP08-051 2xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 2xOP17-042 3xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["Gabriele Di Bella", "enel-op15-op17", "29", "Europe", "T16 (8-1)", "EGB", "VictoryRoad", "1xOP15-058 4xOP12-071 4xOP15-061 2xOP15-066 4xOP15-067 3xOP15-071 2xST10-010 2xOP09-072 1xOP10-067 1xOP07-064 4xOP15-118 1xOP13-076 3xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["Marco De Luca", "saint-im-gunko-op18", "29", "Europe", "T32", "Regional", "VictoryRoad(1536)", "1xOP18-060 4xOP18-084 4xOP18-085 4xOP18-083 2xOP18-088 4xOP18-119 4xOP18-093 2xOP02-121 1xEB05-034 4xOP18-064 1xOP18-065 4xOP18-095 3xOP18-096 1xOP09-097 4xOP15-077 4xOP05-077 4xOP18-097"],
 ["SergiNadal95", "rocks-d-xebec-op17", "29", "Europe", "T4 (8-1)", "EGB", "VictoryRoad", "1xOP17-039 3xOP08-051 3xOP17-050 4xOP17-045 2xOP17-052 4xOP17-054 3xOP17-042 2xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056 1xOP04-056"],
 ["Rusio D", "rp-luffy-st10", "29", "Europe", "T4 (5-0)", "EGB", "VictoryRoad", "1xST10-002 4xEB05-033 4xOP05-067 4xST18-001 4xOP17-074 4xEB01-061 2xP-107 4xOP05-119 4xOP01-016 4xEB04-002 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["King Soft Cookie", "moria-op14", "28", "Europe", "T4 (4-1)", "Standard Battle", "BlackDragonStore", "1xOP14-060 4xOP10-065 4xOP14-067 4xEB05-034 3xOP14-063 3xOP14-072 2xOP10-072 3xOP14-061 3xOP14-068 4xOP14-074 3xOP10-071 2xOP14-069 1xST34-004 4xOP17-062 2xOP15-078 4xEB05-040 3xOP07-076 1xOP14-078"],
 ["mirkosp", "buggy-op09", "28", "Europe", "1st (4-0)", "Standard Battle", "LGS", "1xOP09-042 4xOP09-056 2xOP18-047 4xST25-001 4xST25-002 4xST25-005 4xOP16-056 4xOP09-048 4xOP12-049 2xP-084 4xST25-003 4xEB05-021 4xOP09-051 4xOP09-057 2xOP06-058"],
 ["KeyLlua", "buggy-op09", "27", "Australia", "1st Place", "Standard Battle", "Northern Boards", "1xOP09-042 4xOP09-056 3xST25-001 4xST25-002 4xST25-005 1xEB05-028 4xOP16-056 4xOP09-048 4xOP12-049 2xP-084 4xST25-003 4xEB05-021 4xOP09-051 4xOP09-057 1xEB02-031 3xOP06-058"],
];

const entries = rows.map(([author, leaderSlug, day, country, placement, eventType, host, text]) => {
 const cards = text.split(" ").map((item, index) => {
  const [quantity, code] = item.split("x");
  const card = catalog.get(code);
  const img = getClassicCardImage(code) ?? card?.fullUrl;
  if (!img) throw new Error(`Missing card image for ${code}`);
  return { code, count: Number(quantity), name: card?.name ?? code, img, role: index === 0 ? "Leader" : "Character" };
 });
 const slug = `${leaderSlug}-eb05-west-nov${day}-${author.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
 return { format: "eb05-op18", region: "west", slug, leaderSlug, deckTemplate: slug, title: `${cards[0].name} EB05 + OP18 ${eventType}`, eventName: eventType, eventType, placement, date: `2026-11-${day}`, author, country, location: country, host, cards };
});

export const eb05WestNov27Nov29MoreDeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05WestNov27Nov29MoreEntrySeeds = entries.map(({ cards, ...entry }) => entry);
