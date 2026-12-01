import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Preserve the submitted quantities and repeated codes.
const rows = [
 ["Riotarou", "shanks-op17", "30", "Japan", "1st (5-0)", "FS", "Cardshop", "1xOP17-020 4xST32-001 2xEB05-018 4xOP17-021 4xOP17-032 3xOP17-029 4xOP17-033 4xST32-002 4xOP17-031 1xOP13-031 4xOP17-027 3xOP18-118 4xOP17-022 1xOP14-037 4xOP17-036 4xOP17-037"],
 ["JackleMeh", "buggy-op09", "29", "Malaysia", "T8 (11-2)", "FlameFlame", "Bandai", "1xOP09-042 4xOP09-056 3xOP18-047 2xOP18-051 4xST25-002 4xST25-004 4xST25-005 4xOP16-056 4xOP09-048 4xOP16-051 4xST25-003 4xEB05-021 3xOP09-051 2xOP18-059 4xOP09-057"],
 ["PBJOnePi", "enel-op15-op17", "29", "Malaysia", "T16 (9-3)", "FlameFlame", "Bandai", "1xOP15-058 4xOP12-071 4xOP15-061 3xOP15-066 4xOP15-067 3xST10-010 2xOP09-072 2xOP10-067 4xOP15-118 1xOP13-076 3xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077 1xOP09-077"],
 ["Ray winnesa", "buggy-op09", "29", "Malaysia", "T16", "FlameFlame", "Bandai", "1xOP09-042 4xOP09-056 4xOP18-047 3xOP18-051 2xST25-001 4xST25-002 4xST25-005 4xOP16-056 4xOP09-048 4xST25-003 4xEB05-021 4xOP09-051 2xOP18-059 4xOP09-057 2xOP16-058 1xOP06-058"],
 ["Azizi", "buggy-op09", "29", "Malaysia", "NA (7-1)", "EGB", "Bandai", "1xOP09-042 4xOP09-056 2xOP15-052 2xOP18-047 2xOP18-051 4xST25-002 2xST25-004 4xST25-005 4xOP16-056 4xOP09-048 2xOP16-051 4xST25-003 4xEB05-021 4xOP09-051 2xOP18-059 4xOP09-057 2xOP16-058"],
 ["Ohm", "enel-op15-op17", "29", "HK", "1st (14-2)", "FlameFlame", "Bandai", "1xOP15-058 4xOP12-071 4xOP15-061 3xOP15-066 4xOP15-067 2xST10-010 2xOP12-063 2xOP10-067 1xOP15-060 4xOP15-118 1xOP13-076 4xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["Brian Law", "saint-im-gunko-op18", "29", "HK", "T8 (12-2)", "FlameFlame", "Bandai(1118)", "1xOP18-060 4xOP18-084 4xOP18-085 4xOP18-083 1xOP13-091 3xOP18-088 4xOP18-119 4xOP18-093 2xOP18-093 4xOP17-074 4xOP18-064 1xST34-004 2xOP18-065 1xOP13-096 4xOP18-095 4xOP18-096 4xOP18-097"],
 ["KingsleyL", "law-op14-eb05", "29", "HK", "T8 (10-4)", "FlameFlame", "Bandai(1118)", "1xOP14-001 2xOP13-007 4xOP14-010 4xOP14-013 4xOP15-009 4xOP14-004 3xOP18-011 4xOP14-002 2xOP17-016 4xPRB02-003 4xEB05-001 3xOP14-007 1xOP14-015 1xEB04-007 3xOP14-009 3xOP17-005 4xOP14-019"],
 ["Atlas", "luffy-op13", "29", "HK", "T32 (11-1)", "FlameFlame", "Bandai(1118)", "1xOP13-001 4xOP01-016 2xEB04-002 4xST21-003 4xEB04-007 4xEB02-017 4xOP14-031 4xOP18-031 4xOP13-027 1xOP15-032 4xOP18-034 4xOP18-118 1xOP04-016 4xST31-005 2xOP12-037 4xOP05-038"],
 ["LL", "rocks-d-xebec-op17", "29", "HK", "T32 (9-3)", "FlameFlame", "Bandai", "1xOP17-039 4xOP08-051 3xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 3xOP17-042 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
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

export const eb05EastNov29Nov30MoreDeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05EastNov29Nov30MoreEntrySeeds = entries.map(({ cards, ...entry }) => entry);
