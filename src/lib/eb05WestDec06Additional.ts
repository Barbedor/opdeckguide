import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Preserve the submitted quantities exactly, including repeated codes.
const rows = [
 ["Antics", "luffy-ace-st30", "12-06", "Europe", "2nd Place", "Regional", "Munich", "1xST30-001 4xOP01-016 2xEB04-002 4xOP12-015 4xST21-014 4xST31-001 4xEB02-017 3xPRB02-005 3xST30-012 4xOP04-016 4xST31-005 3xOP17-017 2xOP10-018 2xOP01-055 2xOP12-037 1xOP13-040 3xOP18-038 1xOP05-038"],
 ["Michael BA", "franky-op18", "12-06", "Europe", "1st (9-0)", "Treasure Cup", "Utrecht", "1xOP18-021 4xOP18-061 3xEB02-035 2xOP18-072 2xEB02-061 4xEB02-017 3xPRB02-005 4xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 2xOP18-077 3xOP18-078 4xOP18-038"],
 ["Rookae", "saint-im-gunko-op18", "12-06", "Europe", "T8", "Treasure Cup", "Utrecht", "1xOP18-060 4xOP18-084 4xOP18-085 4xOP18-083 3xOP18-088 4xOP18-119 4xOP18-093 2xOP18-093 1xEB05-034 4xOP18-064 1xOP05-119 1xOP18-065 4xOP18-095 4xOP18-096 4xOP15-078 2xOP05-077 4xOP18-097"],
 ["Ricky (Xaxa)", "buggy-op16", "12-06", "Australia", "1st (4-0)", "SB", "Nakama Collectibles", "1xOP16-041 4xEB05-025 3xOP16-055 2xOP18-051 4xOP18-054 2xEB05-028 4xOP16-045 4xOP16-056 3xOP16-048 4xOP16-042 4xOP16-042 4xOP16-042 4xOP16-042 2xOP16-042 2xOP18-048 2xOP18-046 2xOP07-056"],
 ["MiserysTCG", "saint-im-gunko-op18", "12-06", "NA", "1st (9-0)", "Regional", "TopCutEvent(768)", "1xOP18-060 4xOP18-084 4xOP18-085 1xEB05-046 4xOP18-083 1xOP13-091 3xOP18-088 4xOP18-119 4xOP18-093 1xOP18-093 1xEB05-034 4xOP17-074 3xOP18-064 1xOP14-069 1xOP18-065 4xOP18-096 3xOP15-078 3xOP05-077 4xOP18-097"],
 ["Zhanjo", "spandam-op18", "12-06", "NA", "2nd Place", "Regional", "TopCutEvent(768)", "1xOP18-079 4xOP18-105 4xOP17-109 3xEB05-051 4xOP12-112 2xOP18-109 4xOP17-114 4xOP18-100 3xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 3xOP16-119 4xOP18-113 2xOP17-112 2xOP18-116 2xOP18-117"],
 ["David", "buggy-op09", "12-06", "NA", "T4", "Regional", "TopCutEvent(768)", "1xOP09-042 4xOP09-056 2xOP17-054 2xST25-001 4xST25-002 4xST25-004 4xST25-005 4xOP16-056 4xOP09-048 2xOP12-049 2xOP16-051 4xST25-003 4xEB05-021 3xOP09-051 2xOP18-059 4xOP09-057 1xOP16-058"],
 ["Mark", "franky-op18", "12-06", "NA", "T8", "Regional", "TopCutEvent(768)", "1xOP18-021 4xOP18-061 3xEB02-035 2xOP18-072 4xEB02-017 3xPRB02-005 2xOP18-031 4xOP18-027 4xOP18-034 4xOP15-078 4xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 2xOP18-038"],
 ["DanielHMasso", "nico-robin-eb05", "12-06", "NA", "T16 (8-1)", "Regional", "TopCutEvent(768)", "1xEB05-010 4xOP09-106 4xOP13-113 3xEB05-050 3xOP06-106 4xEB05-057 4xOP17-109 2xEB05-052 2xEB04-058 4xEB05-055 3xOP14-108 3xOP17-114 3xOP18-031 4xEB05-016 3xOP17-022 4xOP14-118"],
 ["gionni", "enel-op15-op17", "12-05", "Europe", "T16 (11-1)", "Regional", "Utrecht Regional", "1xOP15-058 4xOP12-071 4xOP15-061 4xOP15-066 4xOP15-067 3xST10-010 2xOP09-072 2xOP10-067 4xOP15-118 1xOP13-076 3xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["RD SStorm", "franky-op18", "12-06", "NA", "17th Place", "Regional", "TopCutEvent(768)", "1xOP18-021 4xOP18-061 4xEB02-017 4xPRB02-005 4xOP13-027 4xOP18-027 4xOP18-034 2xOP18-029 4xOP15-078 4xOP09-078 4xOP18-075 4xOP18-076 4xOP18-078 4xOP18-038"],
 ["Kevin P", "luffy-ace-st30", "12-06", "NA", "2nd (7-1)", "Treasure Cup", "TopCutEvent", "1xST30-001 4xOP01-016 4xEB04-002 4xOP12-015 4xST21-014 4xST31-001 4xEB02-017 4xST30-012 4xOP04-016 2xOP12-018 4xST31-005 4xOP17-017 1xST21-017 2xOP12-037 3xOP13-040 2xOP18-038"],
 ["ric", "franky-op18", "12-06", "NA", "3rd (7-1)", "Treasure Cup", "TopCutEvent", "1xOP18-021 2xOP18-070 4xOP18-061 4xOP08-067 3xOP05-074 2xOP18-072 3xEB02-017 4xOP18-027 4xOP18-034 3xOP18-118 3xOP17-022 4xOP09-078 3xOP18-075 4xOP18-076 3xOP18-077 4xOP18-078"],
 ["RD Wyzguy", "enel-op15-op17", "12-06", "NA", "5th (7-1)", "Treasure Cup", "TopCutEvent", "1xOP15-058 3xOP12-071 4xOP15-061 3xOP15-066 4xOP15-067 3xST10-010 3xOP12-063 2xOP10-067 1xOP18-064 4xOP15-118 1xOP13-076 3xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["SaffronTCG", "franky-op18", "12-06", "NA", "T8", "Treasure Cup", "TopCutEvent", "1xOP18-021 4xOP18-061 4xEB02-035 2xEB02-061 4xEB02-017 4xPRB02-005 4xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 1xOP05-077 4xOP18-075 4xOP18-076 4xOP18-078 4xOP18-038"],
 ["Sean", "enel-op15-op17", "12-06", "NA", "T16 (6-2)", "Treasure Cup", "TopCutEvent", "1xOP15-058 3xOP12-071 4xOP15-061 3xOP15-066 4xOP15-067 3xOP15-071 1xOP09-072 3xOP12-063 2xOP10-067 4xOP15-118 1xOP13-076 3xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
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

export const eb05WestDec06AdditionalDeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05WestDec06AdditionalEntrySeeds = entries.map(({ cards, ...entry }) => entry);
