import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Preserve the submitted quantities and repeated codes exactly.
const rows = [
 ["Pino", "saint-im-gunko-op18", "12-06", "Japan", "1st (4-0)", "FS", "Seagull", "1xOP18-060 4xOP18-084 4xOP18-085 1xOP13-089 4xOP18-083 1xOP13-091 4xOP18-088 4xOP18-119 4xOP18-093 2xOP18-093 2xEB05-034 4xOP18-064 2xOP18-065 4xOP18-095 4xOP18-096 2xOP05-077 4xOP18-097"],
 ["MankyMonkey", "law-op14-eb05", "12-06", "Japan", "1st (5-0)", "FS", "Cardshop", "1xOP14-001 2xOP13-007 4xOP14-013 4xOP15-009 4xOP14-004 3xOP18-011 3xOP07-005 4xOP14-002 4xOP17-016 4xPRB02-003 4xEB05-001 2xOP14-007 2xOP14-009 4xOP17-005 4xOP14-019 2xST21-017"],
 ["Kenneth", "luffy-op13", "12-06", "Singapore", "T8 (8-1)", "BCF", "Bandai Card Games Fest", "1xOP13-001 4xOP01-016 1xEB04-002 4xST21-003 4xEB04-007 4xEB02-017 4xOP14-031 4xOP18-031 4xOP13-027 1xOP18-027 1xOP15-032 4xOP18-034 4xOP18-118 1xOP04-016 4xST31-005 2xOP12-037 4xOP05-038"],
 ["mayaluka", "linlin-op17", "12-06", "Singapore", "T8 (8-3)", "BCF", "Bandai Card Games Fest", "1xOP17-099 2xOP13-113 4xOP17-113 4xOP06-101 4xOP11-106 4xEB05-051 4xOP17-109 4xOP17-103 4xOP17-114 4xOP17-110 4xOP14-104 4xOP17-112 4xEB05-059 4xOP17-117"],
 ["Aoyama", "luffy-op13", "12-06", "Japan", "1st (5-0)", "FS", "Cardshop", "1xOP13-001 4xOP01-016 2xEB04-002 4xEB04-007 4xEB02-017 4xOP18-026 2xOP14-022 4xOP18-031 4xOP13-027 2xOP18-027 3xOP15-032 3xOP18-034 4xOP18-118 4xST31-005 2xOP12-037 4xOP05-038"],
 ["Sakanoko", "spandam-op18", "12-06", "Japan", "1st (12-0)", "Regional", "Bandai", "1xOP18-079 4xOP18-105 4xEB05-051 4xOP17-109 4xOP17-114 4xOP18-100 4xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 4xOP16-119 4xOP18-113 3xOP17-112 4xOP18-116 2xOP18-117"],
 ["Kyohe", "enel-op15-op17", "12-06", "Japan", "2nd Place", "Regional", "Bandai", "1xOP05-098 3xOP11-106 4xOP15-103 4xOP17-107 4xOP17-109 4xOP07-107 1xOP15-113 4xEB04-058 4xOP17-114 4xOP14-104 4xOP16-119 4xOP17-112 4xOP06-115 3xOP14-118 3xEB04-059"],
 ["sho", "buggy-op09", "12-06", "Japan", "T8", "Regional", "Bandai(Tokyo)", "1xOP09-042 4xOP09-056 3xOP18-047 2xOP18-051 3xOP18-053 1xOP17-054 4xST25-002 4xST25-004 2xST25-005 4xOP16-056 4xOP09-048 4xST25-003 4xEB05-021 3xOP09-051 4xOP18-059 4xOP09-057"],
 ["Nakama", "rp-luffy-st10", "12-06", "Japan", "9th (8-1)", "Regional", "Bandai(Tokyo)", "1xST10-002 4xEB05-033 2xST18-001 4xOP17-074 4xEB01-061 2xP-107 4xOP05-119 4xOP01-016 4xEB04-002 4xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 2xOP10-079 4xST31-005"],
 ["Kuma", "franky-op18", "12-06", "Japan", "1st (5-0)", "Flagship Battle", "Bandai", "1xOP18-021 4xOP18-061 3xEB02-035 3xOP18-072 4xEB02-017 3xPRB02-005 2xOP18-031 3xOP18-027 1xOP15-032 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 2xOP18-038"],
 ["Shibata", "enel-op15-op17", "12-06", "Japan", "1st (5-0)", "Flagship Battle", "Bandai", "1xOP05-098 4xOP11-106 4xOP15-103 4xOP17-107 4xOP17-109 2xOP07-107 2xOP15-113 4xEB04-058 4xOP17-114 4xOP14-104 4xOP16-119 4xOP17-112 4xOP06-115 4xOP14-118 2xEB04-059"],
 ["Chonchi", "boa-hancock-op14", "12-06", "Japan", "1st Place", "FS", "Tsutaya(28)", "1xOP14-041 1xOP06-106 4xOP17-109 4xOP14-114 4xOP15-113 4xEB04-058 4xOP16-113 4xOP14-105 4xOP14-107 2xOP14-108 4xOP14-104 2xOP16-119 4xOP14-112 2xEB05-028 2xOP11-054 2xOP06-115 1xOP14-118 1xOP07-057 1xOP06-058"],
 ["Sakachan", "franky-op18", "12-05", "Japan", "1st Place", "FS", "cardshopmana", "1xOP18-021 1xOP15-069 4xOP18-061 4xST18-004 4xOP18-072 4xEB02-017 4xOP18-027 2xOP15-032 4xOP18-034 4xOP18-118 4xOP09-078 1xOP18-075 4xOP18-076 4xOP18-077 4xOP18-078 2xOP18-038"],
 ["M2", "franky-op18", "12-05", "Japan", "1st (5-0)", "FS", "Gameshoparashi", "1xOP18-021 4xOP18-061 4xEB02-035 3xOP18-072 1xEB02-061 4xEB02-017 2xPRB02-005 1xOP18-031 4xOP18-027 1xOP15-032 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 1xOP18-038"],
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

export const eb05EastDec05Dec06MoreDeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05EastDec05Dec06MoreEntrySeeds = entries.map(({ cards, ...entry }) => entry);
