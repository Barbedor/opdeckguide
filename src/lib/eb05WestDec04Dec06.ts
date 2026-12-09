import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Keep submitted quantities exactly as provided, including repeated codes.
const rows = [
 ["Carlo Marinelli", "spandam-op18", "12-06", "Europe", "1st (12-1)", "Regional", "Munich", "1xOP18-079 4xOP18-105 4xOP18-110 4xOP17-109 2xEB05-051 4xOP12-112 2xOP18-109 3xOP17-114 4xOP18-100 2xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 4xOP16-119 3xOP18-113 1xOP17-112 2xOP18-116 2xOP18-117"],
 ["ssandrow", "rocks-d-xebec-op17", "12-06", "Europe", "T4", "Regional", "Munich", "1xOP17-039 4xOP08-051 2xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 2xOP17-042 2xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["Kevin Troru", "rp-luffy-st10", "12-06", "Europe", "T8", "Treasure Cup", "Utrecht", "1xST10-002 4xEB05-033 1xOP05-067 4xST18-001 4xOP17-074 4xEB01-061 2xP-107 4xOP05-119 4xOP01-016 2xOP13-016 3xEB04-002 2xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["yurik34", "saint-im-gunko-op18", "12-06", "Europe", "T16 (8-1)", "Treasure Cup", "Utrecht", "1xOP18-060 4xOP18-084 4xOP18-085 4xOP18-083 1xOP13-091 2xOP18-088 4xOP18-119 4xOP18-093 2xOP18-093 2xEB05-034 4xOP18-064 2xOP18-065 4xOP18-095 3xOP18-096 4xOP15-078 2xOP05-077 4xOP18-097"],
 ["Traich", "nico-robin-eb05", "12-06", "Europe", "1st Place", "Treasure Cup", "Munich", "1xEB05-010 4xOP09-106 4xOP13-113 4xEB05-057 4xOP17-109 4xEB05-052 4xEB04-058 4xEB05-055 3xOP17-114 2xOP15-035 4xPRB02-005 2xOP18-031 4xEB05-016 3xOP17-022 4xOP14-118"],
 ["Ludvig", "enel-op15-op17", "12-06", "Europe", "2nd Place", "Treasure Cup", "Munich", "1xOP15-058 4xOP12-071 4xOP15-061 3xOP15-066 4xOP15-067 3xOP15-071 3xST10-010 2xOP10-067 4xOP15-118 1xOP13-076 3xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["Jacopo Zuccatelli", "enel-op15-op17", "12-06", "Europe", "T4", "Treasure Cup", "Munich", "1xOP15-058 4xOP12-071 4xOP15-061 3xOP15-066 4xOP15-067 3xST10-010 1xOP09-072 3xOP12-063 1xOP10-067 4xOP15-118 4xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["Radzias23", "nico-robin-eb05", "12-06", "Europe", "T4 (7-1)", "Treasure Cup", "Munich", "1xEB05-010 4xOP09-106 4xOP13-113 2xEB05-050 4xEB05-057 4xOP17-109 4xOP12-112 4xEB05-052 2xEB04-058 4xEB05-055 3xOP17-114 1xOP17-112 3xOP18-031 4xEB05-016 3xOP17-022 4xOP14-118"],
 ["SalvaOPTCG", "franky-op18", "12-06", "Europe", "T8 (7-1)", "Treasure Cup", "Munich", "1xOP18-021 4xOP18-061 3xEB02-035 3xOP18-072 2xEB02-061 4xEB02-017 3xPRB02-005 4xOP18-027 4xOP18-034 1xOP17-022 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 1xOP18-038"],
 ["DaniellHMasso", "nico-robin-eb05", "12-06", "NA", "T16 (8-1)", "Regional", "TopCutEvent(768)", "1xEB05-010 4xOP09-106 4xOP13-113 3xEB05-050 3xOP06-106 4xEB05-057 4xOP17-109 2xEB05-052 2xEB04-058 4xEB05-055 3xOP14-108 3xOP17-114 3xOP18-031 4xEB05-016 3xOP17-022 4xOP14-118"],
 ["oblomovGG", "saint-im-gunko-op18", "12-05", "Italy", "1st (6-1)", "SB", "LGS", "1xOP18-060 4xOP18-084 4xOP18-085 4xOP18-083 2xOP18-088 4xOP18-119 4xOP18-093 2xOP18-093 2xEB05-034 4xOP18-064 1xOP18-065 4xOP18-095 3xOP18-096 4xOP15-078 4xOP05-077 4xOP18-097"],
 ["BigEOPTC", "rocks-d-xebec-op17", "12-05", "Europe", "2nd (12-3)", "Regional", "Utrecht Regional", "1xOP17-039 4xOP08-051 1xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 1xOP17-041 4xOP17-042 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["deso2121", "buggy-op09", "12-05", "Europe", "T8", "Regional", "Utrecht Regional", "1xOP09-042 4xOP09-056 4xOP18-047 2xOP18-051 2xOP17-054 4xST25-001 3xST25-002 3xST25-005 1xEB05-028 4xOP16-056 4xOP09-048 4xST25-003 4xEB05-021 2xOP09-051 2xOP18-059 4xOP09-057 3xOP09-060"],
 ["Hrvoje H", "buggy-op09", "12-05", "Europe", "T8 (11-2)", "Regional", "Utrecht Regional", "1xOP09-042 4xOP09-056 2xOP18-047 4xOP18-051 2xOP17-054 2xST25-002 4xST25-005 4xPRB02-008 4xOP16-056 4xOP09-048 4xST25-003 4xEB05-021 2xOP09-051 4xOP18-059 4xOP09-057 2xOP16-058"],
 ["Flame D Wingman", "rp-luffy-st10", "12-05", "Europe", "T4", "Regional", "Utrecht Regional", "1xST10-002 4xEB05-033 4xOP05-067 4xST18-001 4xOP17-074 3xEB01-061 2xP-107 4xOP05-119 4xOP01-016 1xOP13-016 4xEB04-002 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["fedemeco", "rp-luffy-st10", "12-05", "Europe", "T16 (9-3)", "Regional", "Utrecht Regional", "1xST10-002 4xEB05-033 2xOP05-067 3xST18-001 4xOP17-074 4xEB01-061 3xP-107 4xOP05-119 4xOP01-016 4xEB04-002 2xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["Mauzio", "rocks-d-xebec-op17", "12-05", "Europe", "T16", "Regional", "Utrecht Regional", "1xOP17-039 4xOP08-051 3xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 3xOP17-042 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["Santos", "buggy-op09", "12-05", "Europe", "T32", "Regional", "Utrecht Regional", "1xOP09-042 4xOP09-056 3xOP18-051 2xOP18-053 2xOP17-054 4xST25-002 4xST25-004 4xST25-005 4xOP16-056 4xOP09-048 2xOP16-051 4xST25-003 4xEB05-021 3xOP09-051 2xOP18-059 4xOP09-057"],
 ["mirkosp95", "buggy-op09", "12-05", "Europe", "T32 (8-2)", "Regional", "Utrecht Regional", "1xOP09-042 4xOP09-056 3xOP18-047 3xOP18-051 3xST25-001 4xST25-002 4xST25-005 4xOP16-056 4xOP09-048 1xP-084 4xST25-003 4xEB05-021 4xOP09-051 2xOP18-059 4xOP09-057 2xOP09-060"],
 ["Radical", "saint-im-gunko-op18", "12-05", "Europe", "T64 (8-2)", "Regional", "Utrecht Regional", "1xOP18-060 4xOP18-084 3xOP18-085 2xOP13-089 4xOP18-083 2xOP18-088 4xOP18-119 4xOP18-093 2xOP02-121 4xOP18-064 1xOP05-119 2xOP18-065 4xOP18-095 4xOP18-096 4xOP15-078 2xOP05-077 4xOP18-097"],
 ["Jay", "spandam-op18", "12-05", "Europe", "T64 (8-2)", "Regional", "Utrecht Regional", "1xOP18-079 4xOP18-105 4xOP18-110 4xOP17-109 4xOP12-112 4xEB04-058 1xOP18-109 3xOP17-114 4xOP18-100 4xOP18-103 4xOP18-099 4xOP16-119 4xOP18-113 2xOP17-112 4xOP18-116"],
 ["Virtu0so2", "rocks-d-xebec-op17", "12-05", "NA", "1st (6-0)", "SB", "NLX Treasure", "1xOP17-039 3xOP08-051 2xOP17-050 4xOP17-045 3xOP17-052 4xOP17-054 4xOP17-042 2xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["Rolas", "spandam-op18", "12-05", "Europe", "1st (4-0)", "SB", "The Golden Deck(24)", "1xOP18-079 4xOP18-105 3xOP18-108 4xOP17-109 2xEB04-058 4xOP18-109 2xOP17-114 4xOP18-100 4xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 4xOP16-119 4xOP18-113 2xOP18-116 2xOP18-115 2xOP18-117"],
 ["Kevin", "luffy-op13", "12-05", "Australia", "1st (4-0)", "SB", "LGS", "1xOP13-001 4xOP13-016 3xOP14-013 4xEB05-001 3xOP07-022 4xOP06-033 3xST24-002 4xEB01-013 4xOP14-031 4xOP12-023 4xST32-002 3xOP13-031 2xOP17-022 2xOP01-055 4xEB01-020 2xOP04-038"],
 ["Luis Trincado", "enel-op15-op17", "12-04", "Spain", "1st (6-0)", "ShopEvent", "LGS", "1xOP15-058 4xOP12-071 4xOP15-061 2xOP15-066 4xOP15-067 3xST10-010 2xOP09-072 2xOP12-063 1xOP10-067 4xOP15-118 1xOP13-076 4xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["Minhute", "bonney-sample-op16", "12-04", "NA", "1st (5-0)", "SB", "Dream Store", "1xOP07-019 4xST02-007 3xEB01-015 3xEB05-018 2xOP15-035 3xST24-002 4xEB01-012 2xOP07-026 3xOP08-023 4xOP12-118 2xOP14-033 3xST32-002 4xOP13-031 3xOP12-030 1xOP06-118 2xST16-004 1xST24-004 3xOP17-022 1xOP12-037 2xOP13-040"],
 ["Lorenzo Lacopini", "luffy-ace-st30", "12-04", "Europe", "1st (4-0)", "SB", "LGS", "1xST30-001 4xOP01-016 4xEB04-002 4xOP12-015 4xST21-014 4xST31-001 4xEB02-017 4xST30-012 4xOP04-016 4xST31-005 4xOP17-017 1xST21-017 2xOP12-037 3xOP13-040 4xOP18-038"],
];

const entries = rows.map(([author, leaderSlug, monthDay, country, placement, eventType, host, text]) => {
 const cards = text.split(" ").map((item, index) => {
  const [quantity, code] = item.split("x");
  const card = catalog.get(code);
  const img = getClassicCardImage(code) ?? card?.fullUrl;
  if (!img) throw new Error(`Missing card image for ${code}`);
  return { code, count: Number(quantity), name: card?.name ?? code, img, role: index === 0 ? "Leader" : "Character" };
 });
 const slug = `${leaderSlug}-eb05-west-${monthDay}-${author.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
 const [month, day] = monthDay.split("-");
 const date = `2026-${month}-${day}`;
 return { format: "eb05-op18", region: "west", slug, leaderSlug, deckTemplate: slug, title: `${cards[0].name} EB05 + OP18 ${eventType}`, eventName: eventType, eventType, placement, date, author, country, location: country, host, cards };
});

export const eb05WestDec04Dec06DeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05WestDec04Dec06EntrySeeds = entries.map(({ cards, ...entry }) => entry);
