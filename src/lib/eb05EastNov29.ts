import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Preserve the submitted counts and repeated card codes.
const rows = [
 ["Edvan Teh", "law-op14-eb05", "Malaysia", "1st (14-1)", "FlameFlame", "Bandai", "1xOP14-001 2xOP14-010 4xOP14-013 4xOP15-009 4xOP14-004 4xOP14-011 2xOP07-005 4xOP14-002 4xOP17-016 4xPRB02-003 4xEB05-001 3xOP14-015 3xOP14-009 1xOP09-118 3xOP17-005 4xOP14-019"],
 ["TeeHanYong", "rp-luffy-st10", "Malaysia", "2nd (13-2)", "FlameFlame", "Bandai", "1xST10-002 4xEB05-033 3xOP05-067 3xST18-001 4xOP17-074 4xEB01-061 3xP-107 4xOP05-119 3xOP01-016 3xOP13-007 3xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["Ng Zi Yuan", "luffy-op13", "Malaysia", "T8 (10-3)", "FlameFlame", "Bandai", "1xOP13-001 4xOP01-016 4xEB04-002 4xEB04-007 4xEB02-017 4xOP18-026 4xOP14-031 4xOP18-031 4xOP13-027 1xOP15-032 2xOP18-034 4xOP18-118 1xOP04-016 4xST31-005 2xOP12-037 4xOP05-038"],
 ["Alfred Goh", "franky-op18", "Malaysia", "T8", "FlameFlame", "Bandai", "1xOP18-021 3xOP09-069 4xOP18-061 3xST18-004 4xOP18-066 3xOP18-072 1xEB02-061 4xEB02-017 1xOP18-027 4xOP18-034 3xOP18-118 4xOP09-078 4xOP18-075 4xOP18-076 4xOP18-077 4xOP18-078"],
 ["Zhiyang Lim", "rp-luffy-st10", "Malaysia", "T16 (9-2)", "FlameFlame", "Bandai", "1xST10-002 4xEB05-033 3xOP05-067 4xST18-001 4xOP17-074 4xEB01-061 3xP-107 4xOP05-119 4xOP01-016 4xEB04-002 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["Tien Khai", "enel-op15-op17", "Malaysia", "T16 (8-3)", "FlameFlame", "Bandai", "1xOP15-058 4xOP12-071 4xOP15-061 4xOP15-066 4xOP15-067 4xOP12-063 2xOP10-067 1xOP15-060 4xOP15-118 1xOP13-076 3xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["Kong_RedRabbit", "luffy-op13", "HK", "3rd (14-2)", "FlameFlame", "Bandai", "1xOP13-001 2xOP01-016 4xEB04-002 4xEB04-007 4xEB02-017 4xOP18-026 2xOP14-022 2xOP14-031 4xOP18-031 4xOP13-027 2xOP15-032 3xOP18-034 3xOP18-118 2xOP17-022 1xOP04-016 4xST31-005 1xOP13-040 4xOP05-038"],
 ["Knu", "buggy-op09", "HK", "T8", "FlameFlame", "Bandai", "1xOP09-042 4xOP09-056 4xOP18-047 2xOP18-051 3xST25-001 4xST25-002 4xST25-005 1xEB05-028 4xOP16-056 4xOP09-048 1xP-084 4xST25-003 4xEB05-021 1xOP18-046 4xOP09-051 1xOP18-059 4xOP09-057 1xOP16-058"],
 ["Jet Sheng", "enel-op15-op17", "HK", "2nd (12-3)", "FlameFlame", "Bandai(1118)", "1xOP15-058 4xOP12-071 4xOP15-061 4xOP15-066 4xOP15-067 3xST10-010 1xOP09-072 1xOP10-067 1xOP15-060 4xOP15-118 1xOP13-076 4xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["Icezzey", "rocks-d-xebec-op17", "HK", "T16 (11-3)", "FlameFlame", "Bandai(1118)", "1xOP17-039 4xOP08-051 4xOP17-045 4xOP17-052 4xOP17-054 2xOP17-042 3xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056 1xEB02-030"],
 ["Yin", "enel-op15-op17", "HK", "T16 (10-4)", "FlameFlame", "Bandai(1118)", "1xOP15-058 4xOP12-071 4xOP15-061 3xOP15-066 4xOP15-067 2xST10-010 1xOP09-072 2xOP12-063 2xOP10-067 1xOP15-060 4xOP15-118 4xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["Mond", "rp-luffy-st10", "HK", "T16 (8-4)", "FlameFlame", "Bandai(1118)", "1xST10-002 4xEB05-033 2xST18-001 4xOP17-074 4xEB01-061 2xP-107 4xOP05-119 4xOP01-016 4xEB04-002 4xST21-003 4xEB04-007 2xOP13-076 4xOP15-078 4xOP09-078 4xST31-005"],
 ["Arlen", "saint-im-gunko-op18", "HK", "T16", "FlameFlame", "Bandai(1118)", "1xOP18-060 4xOP18-084 4xOP18-085 1xOP13-089 4xOP18-083 3xOP18-088 4xOP18-119 4xOP18-093 2xOP18-093 4xOP17-074 4xOP18-064 1xST34-004 2xOP18-065 1xOP13-096 4xOP18-095 4xOP18-096 4xOP18-097"],
 ["Mokuzon", "sugar-op10", "HK", "T32 (8-3)", "FlameFlame", "Bandai", "1xOP10-003 4xOP10-065 4xOP10-072 4xOP18-066 3xP-107 4xEB05-004 1xEB04-007 4xOP09-004 3xOP13-076 4xOP15-078 4xEB05-040 4xOP07-076 4xOP14-078 3xOP12-018 4xOP10-018"],
 ["Chaki", "spandam-op18", "Japan", "1st Place", "FS", "DragonStar(26)", "1xOP18-079 4xOP18-105 4xOP18-110 4xOP17-109 4xEB04-058 4xOP18-109 4xOP17-114 4xOP18-100 4xOP18-103 1xOP18-098 2xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 3xOP16-119 4xOP18-113 2xOP18-116 2xOP18-117"],
 ["Satoson", "luffy-op01", "Japan", "1st Place", "EGB", "GameSpace(32)", "1xOP01-003 4xOP13-016 3xST30-004 4xEB05-001 4xOP07-022 2xST32-001 4xOP06-033 4xOP14-022 4xOP14-031 4xOP12-023 4xST32-002 4xOP13-031 4xOP17-022 2xOP01-029 2xOP01-055 1xOP10-040"],
 ["ajie", "luffy-op01", "PH", "1st (5-0)", "EGB", "Block101", "1xOP01-003 4xOP13-016 3xST30-004 4xEB05-001 4xOP07-022 1xST32-001 4xOP06-033 4xOP14-022 4xOP14-031 3xEB01-012 4xOP12-023 4xST32-002 4xOP13-031 4xOP17-022 2xOP01-055 1xOP08-036"],
 ["Aruta", "buggy-op09", "Japan", "1st (12-1)", "Regional", "BCGFest", "1xOP09-042 4xOP09-056 4xST33-003 4xST25-002 4xST25-004 4xST25-005 4xOP16-056 4xOP09-048 2xOP16-051 4xST25-003 4xEB05-021 4xOP09-051 2xOP18-059 4xOP09-057 2xOP06-058"],
 ["Bakukgeki Taro", "buggy-op09", "Japan", "2nd Place", "Regional", "BCGFest", "1xOP09-042 4xOP09-056 4xOP18-047 4xST25-001 4xST25-002 2xST25-004 4xST25-005 4xOP16-056 4xOP09-048 2xOP16-051 4xST25-003 4xEB05-021 4xOP09-051 2xOP18-059 4xOP09-057"],
 ["Sakamoto", "franky-op18", "Japan", "T4", "Regional", "BCGFest", "1xOP18-021 2xOP18-070 4xOP18-061 4xST18-004 4xOP18-064 4xEB02-017 4xOP18-027 2xOP15-032 4xOP18-034 4xOP18-118 4xOP09-078 4xOP18-076 4xOP18-077 4xOP18-078 2xOP18-038"],
 ["Natsume", "franky-op18", "Japan", "T4", "Regional", "BCGFest", "1xOP18-021 4xOP18-061 4xEB02-035 3xOP18-072 1xEB02-061 4xEB02-017 2xOP18-031 4xOP18-027 1xOP15-032 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 2xOP18-038"],
 ["Baku", "buggy-op09", "Japan", "T8 (9-2)", "Regional", "BCGFest", "1xOP09-042 4xOP09-056 4xOP18-047 3xOP18-051 4xST25-002 4xST25-004 4xST25-005 4xOP16-056 4xOP09-048 2xOP16-051 4xST25-003 4xEB05-021 3xOP09-051 2xOP18-059 4xOP09-057"],
 ["Belgate", "enel-op15-op17", "Japan", "T8 (9-2)", "Regional", "BCGFest", "1xOP15-058 4xOP12-071 4xOP15-061 4xOP15-066 4xOP15-067 2xST10-010 2xOP10-067 4xOP15-118 1xOP13-076 4xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077 2xOP09-077"],
 ["Yoshii", "law-op14-eb05", "Japan", "T16 (8-3)", "Regional", "BCGFest", "1xOP14-001 3xOP13-007 4xOP14-005 4xOP15-009 4xOP14-004 4xOP18-011 4xOP14-002 3xOP17-016 4xPRB02-003 4xEB05-001 3xOP14-007 1xOP14-015 3xOP14-009 4xOP17-005 4xOP14-019 1xST21-017"],
 ["Aire", "buggy-op09", "Japan", "T16 (8-2)", "Regional", "BCGFest", "1xOP09-042 4xOP09-056 4xOP18-053 1xOP17-054 4xST25-004 3xST25-005 4xOP16-056 4xOP09-048 3xOP16-051 4xST33-004 4xST25-003 4xEB05-021 4xOP09-051 1xOP18-059 4xOP09-057 2xOP16-058"],
 ["aru_3739", "luffy-op18", "Japan", "NA (7-2)", "Regional", "BCGFest", "1xOP18-022 4xEB02-017 4xOP18-025 4xOP18-028 4xOP18-036 4xEB05-012 4xOP18-031 4xOP18-027 2xOP18-118 3xOP17-038 3xOP12-037 3xOP16-039 4xOP18-038 4xOP18-039 3xOP07-036"],
];

const entries = rows.map(([author, leaderSlug, country, placement, eventType, host, text]) => {
 const cards = text.split(" ").map((item, index) => {
  const [quantity, code] = item.split("x");
  const card = catalog.get(code);
  const img = getClassicCardImage(code) ?? card?.fullUrl;
  if (!img) throw new Error(`Missing card image for ${code}`);
  return { code, count: Number(quantity), name: card?.name ?? code, img, role: index === 0 ? "Leader" : "Character" };
 });
 const slug = `${leaderSlug}-eb05-east-nov29-${author.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
 return { format: "eb05-op18", region: "east", slug, leaderSlug, deckTemplate: slug, title: `${cards[0].name} EB05 + OP18 ${eventType}`, eventName: eventType, eventType, placement, date: "2026-11-29", author, country, location: country, host, cards };
});

export const eb05EastNov29DeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05EastNov29EntrySeeds = entries.map(({ cards, ...entry }) => entry);
export const eb05EastNov29Leaders = {
 "luffy-op01": { slug: "luffy-op01", code: "OP01-003", name: "Monkey.D.Luffy", format: "eb05-op18", color: "Red", imageSrc: "/assets/guides/Luffy OP01.png", href: "/deck-guides/" },
};
