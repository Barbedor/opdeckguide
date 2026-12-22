import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
const rows = [
 ["Lluís Trincado","mr0-st38","12-20","Spain","1st (9-0)","Standard Battle","LGS(64)","1xST38-001 4xOP05-082 4xOP14-087 4xOP17-095 4xOP14-091 1xST38-010 2xOP14-086 3xST38-008 3xOP14-120 2xOP09-056 1xOP17-054 2xOP16-056 4xEB01-027 3xOP18-080 1xOP18-046 2xOP14-096 4xOP14-099 2xST38-016 4xOP18-059"],
 ["JinbeEnjoyerNr1","law-op14-eb05","12-20","Europe","1st (6-0)","Standard Battle","LGS","1xOP14-001 4xOP14-013 4xOP15-009 4xOP14-004 2xOP14-011 2xEB05-006 2xOP18-011 1xOP07-005 4xOP14-002 3xOP17-016 4xPRB02-003 4xEB05-001 2xOP14-007 2xOP14-015 3xOP14-009 1xOP09-118 4xOP17-005 4xOP14-019"],
 ["Ethan Silverton","mr0-st38","12-20","England","1st (4-0)","Standard Battle","Jesters","1xST38-001 4xOP05-082 4xOP14-087 4xOP17-095 4xOP14-091 2xST38-010 1xOP14-086 4xST38-008 2xOP14-120 2xOP09-056 2xOP16-056 4xEB01-027 2xOP18-080 1xST33-004 2xOP18-046 2xOP14-096 4xOP14-099 2xST38-016 4xOP18-059"],
 ["William Wilson","nico-robin-eb05","12-19","NA","2nd (7-1)","Treasure Cup","PPG","1xEB05-010 4xOP09-106 4xOP13-113 2xEB05-050 4xEB05-057 4xOP17-109 4xOP12-112 3xEB05-052 2xEB04-058 4xEB05-055 4xOP17-114 1xOP17-112 2xOP18-031 1xOP13-031 4xEB05-016 3xOP17-022 4xOP14-118"],
 ["Freddie","rosinante-op12","12-19","NA","9th (7-1)","Treasure Cup","PPG","1xOP12-061 4xOP16-064 4xST10-010 4xP-093 1xOP14-061 4xEB04-038 4xOP16-065 4xOP12-108 4xP-088 4xEB04-058 1xEB03-062 4xOP15-078 4xEB05-040 4xOP16-078 4xOP12-115"],
 ["mcchileno24K","enel-op15-op17","12-19","NA","1st Place","Regional","PPG","1xOP15-058 4xOP12-071 4xOP15-061 4xOP15-066 4xOP15-067 3xST10-010 2xOP09-072 2xOP10-067 4xOP15-118 4xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["Ayden","franky-op18","12-19","NA","2nd (12-3)","Regional","PPG","1xOP18-021 4xOP18-061 3xEB02-035 3xOP18-072 4xEB02-017 4xPRB02-005 2xOP18-031 4xOP18-027 4xOP18-034 1xOP18-029 2xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 2xOP18-038"],
 ["Billy Mac","franky-op18","12-19","NA","T4","Regional","PPG","1xOP18-021 2xOP15-069 4xOP18-061 4xEB02-035 1xOP18-072 4xEB02-017 3xPRB02-005 4xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 3xOP18-038"],
 ["Chris Pak","rp-luffy-st10","12-19","NA","T8","Regional","PPG","1xST10-002 4xEB05-033 2xOP05-067 4xST18-001 4xOP17-074 4xEB01-061 2xP-107 4xOP05-119 4xOP01-016 4xEB04-002 1xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 1xOP18-078 4xST31-005"],
 ["Julien Kehon","rocks-d-xebec-op17","12-19","NA","T8","Regional","PPG","1xOP17-039 4xOP08-051 4xOP17-045 4xOP17-052 4xOP17-054 3xOP17-042 3xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["Lafinte","teach-op09","12-19","NA","5th (9-1) Swiss","Regional","PPG(1000+)","1xOP09-081 4xOP09-089 4xOP09-095 4xOP11-083 2xOP17-095 4xOP09-086 1xPRB02-015 4xEB05-046 4xOP18-080 1xOP09-084 4xOP10-082 3xST27-003 3xOP09-093 4xOP09-096 4xOP09-099 1xOP09-097 3xOP09-098"],
 ["Jack","franky-op18","12-19","OCE","1st (Swiss)","Regional","TAKGames(900+)","1xOP18-021 4xOP18-061 3xEB02-035 3xOP18-072 4xEB02-017 3xPRB02-005 2xOP18-031 3xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 3xOP18-038"],
 ["Dan","franky-op18","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP18-021 4xOP18-061 3xEB02-035 2xOP18-072 1xEB02-061 4xEB02-017 3xPRB02-005 2xOP18-031 4xOP18-027 4xOP18-034 4xOP15-078 4xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 2xOP18-078 2xOP18-038"],
 ["Charlie","franky-op18","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP18-021 4xOP18-061 4xOP08-067 2xOP18-066 4xOP18-072 1xEB02-061 4xEB02-017 2xOP18-027 4xOP18-034 3xOP18-118 2xOP17-022 4xOP09-078 4xOP18-075 4xOP18-076 4xOP18-077 4xOP18-078"],
 ["Eugene","franky-op18","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP18-021 4xOP18-061 2xEB01-033 4xEB02-035 4xOP18-072 1xEB02-061 4xEB02-017 3xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 3xOP18-038"],
 ["Huy","franky-op18","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP18-021 4xOP18-061 3xEB02-035 2xOP18-072 4xEB02-017 4xPRB02-005 3xOP18-031 4xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 1xOP18-038"],
 ["Danny","franky-op18","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP18-021 4xOP18-061 3xEB02-035 2xOP18-072 4xEB02-017 4xPRB02-005 2xOP18-031 4xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 2xOP18-038"],
 ["Christopher","franky-op18","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP18-021 4xOP18-061 3xEB02-035 2xOP18-072 1xEB02-061 4xEB02-017 3xPRB02-005 2xOP18-031 4xOP18-027 4xOP18-034 1xOP18-118 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 2xOP18-078 2xOP18-038"],
 ["Patrick","franky-op18","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP18-021 4xOP18-061 3xEB02-035 2xOP18-072 4xEB02-017 4xPRB02-005 2xOP18-031 4xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 2xOP18-038"],
 ["Jon","franky-op18","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP18-021 4xOP18-061 2xEB01-033 4xEB02-035 4xOP18-072 1xEB02-061 4xEB02-017 3xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 3xOP18-038"],
 ["Geogre","franky-op18","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP18-021 4xOP18-061 4xOP08-067 2xOP18-066 4xOP18-072 1xEB02-061 4xEB02-017 2xOP18-027 4xOP18-034 3xOP18-118 2xOP17-022 4xOP09-078 4xOP18-075 4xOP18-076 4xOP18-077 4xOP18-078"],
 ["Thanh","franky-op18","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP18-021 4xOP18-061 3xEB02-035 2xOP18-072 4xEB02-017 4xPRB02-005 2xOP18-031 4xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 2xOP18-038"],
 ["Kevin","franky-op18","12-19","OCE","T32","Regional","TAKGames(900+)","1xOP18-021 1xOP09-069 4xOP18-061 4xEB02-035 3xOP18-072 4xEB02-017 4xOP18-027 1xOP13-031 4xOP18-034 4xOP15-078 4xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 3xOP01-055"],
 ["Declan","rp-luffy-st10","12-19","OCE","T32","Regional","TAKGames(900+)","1xST10-002 4xEB05-033 4xST18-001 4xOP17-074 4xEB01-061 2xP-107 4xOP05-119 4xOP01-016 2xOP13-016 4xEB04-002 2xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["Richard","rp-luffy-st10","12-19","OCE","T32","Regional","TAKGames(900+)","1xST10-002 4xEB05-033 1xOP05-067 4xST18-001 4xOP17-074 4xEB01-061 2xP-107 4xOP05-119 4xOP01-016 2xOP13-016 3xEB04-002 2xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["Louis","rp-luffy-st10","12-19","OCE","T32","Regional","TAKGames(900+)","1xST10-002 4xEB05-033 2xOP05-067 3xST18-001 4xOP17-074 4xEB01-061 3xP-107 4xOP05-119 4xOP01-016 4xEB04-002 2xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
];

const entries = rows.map(([author, leaderSlug, monthDay, country, placement, eventType, host, text]) => {
 const cards = text.split(" ").map((item, index) => {
  const [quantity, code] = item.split("x");
  const card = catalog.get(code);
  const img = getClassicCardImage(code) ?? card?.fullUrl;
  if (!img) throw new Error(`Missing card image for ${code}`);
  return { code, count: Number(quantity), name: card?.name ?? code, img, role: index === 0 ? "Leader" : "Character" };
 });
 const authorSlug = author.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
 const slug = `${leaderSlug}-eb05-west-${monthDay}-${authorSlug}`;
 const date = `2026-${monthDay}`;
 return { format: "eb05-op18", region: "west", slug, leaderSlug, deckTemplate: slug, title: `${cards[0].name} EB05 + OP18 ${eventType}`, eventName: eventType, eventType, placement, date, author, country, location: country, host, cards };
});

export const eb05WestDec19Dec20DeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05WestDec19Dec20EntrySeeds = entries.map(({ cards, ...entry }) => entry);
