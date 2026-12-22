import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
const rows = [
 ["Brandon","rp-luffy-st10","12-19","OCE","T32","Regional","TAKGames(900+)","1xST10-002 4xEB05-033 1xOP05-067 3xST18-001 4xOP17-074 4xEB01-061 2xP-107 4xOP05-119 4xOP01-016 2xOP13-016 3xEB04-002 3xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["Henry","franky-op18","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP18-021 2xOP15-069 2xOP18-070 4xOP18-061 1xEB01-033 4xEB02-035 3xOP18-072 1xEB02-061 3xEB02-017 2xPRB02-005 2xOP18-031 3xOP18-027 4xOP18-034 2xOP15-078 3xOP09-078 1xOP18-074 4xOP18-075 4xOP18-076 3xOP18-077 2xOP18-078"],
 ["Sterling","franky-op18","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP18-021 4xOP18-061 2xEB01-033 4xEB02-035 4xOP18-072 1xEB02-061 4xEB02-017 3xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 3xOP18-038"],
 ["Neiss","law-op14-eb05","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP14-001 4xOP14-013 4xOP15-009 4xOP14-004 2xOP14-011 3xOP18-011 1xOP07-005 4xOP14-002 3xOP17-016 4xPRB02-003 4xEB05-001 3xOP14-007 2xOP14-015 2xEB04-007 2xOP14-009 3xOP17-005 4xOP14-019 1xOP14-017"],
 ["Miguel","luffy-ace-st30","12-19","OCE","T32","Regional","TAKGames(900+)","1xST30-001 4xOP01-016 1xEB04-002 4xOP12-015 4xST21-014 4xST31-001 4xEB02-017 2xST30-012 2xOP18-031 2xOP15-032 3xOP04-016 4xST31-005 3xOP17-017 2xOP06-018 2xST21-017 1xOP06-038 1xOP12-037 3xOP13-040 4xOP18-038"],
 ["Vieri","luffy-ace-st30","12-19","OCE","T32","Regional","TAKGames(900+)","1xST30-001 4xOP01-016 1xEB04-002 4xOP12-015 4xST21-014 4xST31-001 4xEB02-017 2xST30-012 2xOP18-031 2xOP15-032 3xOP04-016 4xST31-005 3xOP17-017 2xOP06-018 2xST21-017 1xOP06-038 1xOP12-037 3xOP13-040 4xOP18-038"],
 ["Jin","nico-robin-eb05","12-19","OCE","T32","Regional","TAKGames(900+)","1xEB05-010 4xOP09-106 3xOP13-113 3xEB05-050 4xEB05-057 4xOP17-109 2xOP12-112 3xEB05-052 2xEB04-058 4xEB05-055 3xOP17-114 1xOP17-112 2xEB04-018 3xOP18-031 1xOP13-031 4xEB05-016 3xOP17-022 4xOP14-118"],
 ["Harris","buggy-op09","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP09-042 4xOP09-056 3xOP18-047 3xOP18-051 2xOP17-054 4xST25-002 3xST25-004 4xST25-005 4xOP16-056 4xOP09-048 1xOP16-051 4xST25-003 4xEB05-021 3xOP09-051 3xOP18-059 4xOP09-057"],
 ["Matheu","rocks-d-xebec-op17","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP17-039 3xOP08-051 4xOP17-045 4xOP17-052 4xOP17-054 1xEB05-028 3xOP17-042 3xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["Stansun","buggy-op09","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP09-042 4xOP09-056 3xOP17-050 4xOP18-047 4xOP18-051 4xST25-002 4xST25-005 4xOP16-056 4xOP09-048 4xST25-003 4xEB05-021 3xOP09-051 3xOP18-059 4xOP09-057 1xOP16-058"],
 ["Lokhin","buggy-op09","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP09-042 4xOP09-056 3xOP18-047 2xOP18-051 4xOP18-053 1xOP17-054 4xOP10-045 4xST25-005 4xOP16-056 4xOP09-048 4xST25-003 4xEB05-021 3xOP09-051 3xOP18-059 4xOP09-057 2xOP09-060"],
 ["Jovan","buggy-op09","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP09-042 4xOP09-056 4xOP17-050 4xOP18-047 4xOP18-051 4xST25-002 2xST25-005 4xOP16-056 4xOP09-048 4xST25-003 4xEB05-021 2xOP09-051 4xOP18-059 4xOP09-057 1xOP09-060 1xOP16-058"],
 ["Xin Lu","buggy-op09","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP09-042 4xOP09-056 2xOP18-047 2xOP18-051 4xOP18-053 2xOP17-054 4xOP10-045 4xST25-005 4xOP16-056 4xOP09-048 4xST25-003 4xEB05-021 3xOP09-051 3xOP18-059 4xOP09-057 2xOP09-060"],
 ["Phillip","buggy-op09","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP09-042 4xOP09-056 4xOP18-051 2xOP17-054 4xST25-002 4xST25-005 4xOP16-056 4xOP09-048 4xST25-003 4xEB05-021 4xOP09-051 4xOP18-059 4xOP09-057 4xOP16-058"],
 ["Yuxuan","buggy-op09","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP09-042 4xOP09-056 1xOP18-047 1xOP18-053 4xST25-002 4xST25-004 3xST25-005 4xOP16-056 4xOP09-048 4xOP16-051 1xST33-004 4xST25-003 4xEB05-021 3xOP09-051 2xOP18-059 4xOP09-057 3xOP06-058"],
 ["Samuel","rocks-d-xebec-op17","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP17-039 3xOP08-051 2xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 2xOP17-042 3xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["Nelson","sabo-op13","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP13-004 2xOP17-084 2xOP17-086 4xOP17-080 2xOP17-082 1xOP17-083 4xOP17-087 4xOP17-095 3xOP18-092 2xOP18-086 3xOP17-089 2xEB05-046 4xEB05-047 3xOP15-088 1xOP17-119 3xOP17-093 2xOP01-016 2xST01-011 1xEB05-006 1xEB04-007 1xOP14-096 3xEB05-009"],
 ["Eder","imu-op13","12-17","USA","1st (5-0)","SB","LGS","1xOP13-079 2xOP13-086 4xOP18-084 4xOP13-083 3xOP13-089 4xOP18-083 4xOP13-080 4xOP13-091 3xOP18-088 3xOP13-084 4xOP18-093 4xOP13-082 4xOP13-096 2xOP13-098 4xOP18-096 1xOP13-099"],
 ["Caracasa","sugar-op10","12-17","Germany","1st (5-0)","SB","LGS(32)","1xOP10-003 4xOP10-063 4xOP10-072 4xOP14-068 3xOP10-071 4xEB05-004 1xEB04-007 4xOP09-004 3xOP13-076 4xOP15-078 4xEB05-040 1xOP10-078 4xOP07-076 4xOP14-078 2xOP12-018 4xOP10-018"],
 ["GloryToGod","teach-op09","12-13","Canada","3rd (8-1)","Treasure Cup","CartaMagica","1xOP09-081 1xOP09-089 4xOP09-095 4xOP11-083 3xOP17-095 4xOP09-088 4xOP09-086 2xPRB02-015 3xEB05-046 4xOP18-080 4xOP10-082 4xST27-003 4xOP09-093 4xOP09-096 4xOP09-099 1xOP09-098"],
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
 const slug = `${leaderSlug}-eb05-west-${monthDay}-${authorSlug}`;
 return { format: "eb05-op18", region: "west", slug, leaderSlug, deckTemplate: slug, title: `${cards[0].name} EB05 + OP18 ${eventType}`, eventName: eventType, eventType, placement, date: `2026-${monthDay}`, author, country, location: country, host, cards };
});

export const eb05WestDec13Dec19DeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05WestDec13Dec19EntrySeeds = entries.map(({ cards, ...entry }) => entry);
