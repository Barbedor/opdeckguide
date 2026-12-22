import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));

const rows = [
 ["Jimmy Z", "buggy-op09", "12-12", "Canada", "T8", "Regional", "CartaMagica(900)", "1xOP09-042 4xOP09-056 3xOP18-051 4xOP18-053 1xOP17-054 2xST25-001 4xST25-002 3xST25-005 4xOP16-056 4xOP09-048 2xOP16-051 4xST25-003 4xEB05-021 3xOP09-051 4xOP18-059 4xOP09-057"],
 ["HoldenMiller", "rosinante-op12", "12-12", "USA", "2nd Place", "Regional", "VersusGames", "1xOP12-061 4xOP16-064 1xEB05-034 2xST10-010 4xP-093 4xEB04-038 4xOP16-065 4xOP12-108 4xP-088 4xEB04-058 1xEB03-062 4xOP15-078 4xOP17-076 4xOP16-078 1xOP05-077 1xOP07-076 4xOP12-115"],
 ["Rusio D", "rp-luffy-st10", "12-12", "USA", "T8", "Regional", "VersusGames", "1xST10-002 4xEB05-033 2xOP05-067 4xST18-001 4xOP17-074 4xEB01-061 2xP-107 4xOP05-119 4xOP01-016 4xEB04-002 2xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["Joshua G", "buggy-op09", "12-12", "USA", "T8", "Regional", "VersusGames", "1xOP09-042 4xOP09-056 1xOP18-047 2xOP18-051 4xST25-002 4xST25-004 4xST25-005 4xOP16-056 4xOP09-048 2xOP12-049 2xOP16-051 4xST25-003 4xEB05-021 3xOP09-051 4xOP09-057 2xOP09-060 2xOP16-058"],
 ["Frank206621", "spandam-op18", "12-12", "Puerto Rico", "1st (4-0)", "Standard Battle", "House of TCG", "1xOP18-079 4xOP18-105 2xOP18-108 4xOP18-110 4xOP17-109 4xEB04-058 4xOP18-109 4xOP18-100 4xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 4xOP18-113 3xOP18-116 2xOP18-115 2xOP18-117"],
 ["shrub", "spandam-op18", "12-11", "Australia", "1st (8-0)", "Standard Battle", "GoodGames N", "1xOP18-079 4xOP18-105 2xOP18-110 4xOP17-109 2xEB05-051 2xEB04-058 4xOP18-109 4xOP18-100 4xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 4xOP16-119 4xOP18-113 4xOP18-116 1xOP16-116 2xOP18-117"],
 ["Shang", "rp-luffy-st10", "12-13", "Canada", "1st (9-0)", "Treasure Cup", "CartaMagica", "1xST10-002 4xEB05-033 2xOP05-067 4xST18-001 4xOP17-074 4xEB01-061 2xP-107 1xOP09-119 4xOP05-119 4xOP01-016 4xEB04-002 2xST21-003 4xEB04-007 3xOP15-078 4xOP09-078 4xST31-005"],
 ["NinjaSquirtle", "ms-all-sunday-op18", "12-13", "USA", "1st (5-0)", "Standard Battle", "WND Collectibles", "1xOP18-041 4xOP09-056 4xOP16-054 3xOP16-055 2xOP18-047 2xOP18-051 2xOP18-053 4xOP18-054 1xOP17-054 4xOP16-045 3xOP16-056 1xOP18-049 4xOP18-050 3xOP18-052 4xOP18-048 1xP-084 4xOP18-046 4xOP18-059"],
 ["Dearcan", "rocks-d-xebec-op17", "12-13", "Europe", "1st (9-0)", "Treasure Cup", "PECO", "1xOP17-039 3xOP08-051 2xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 3xOP17-042 2xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["DogXwisdom", "franky-op18", "12-12", "Europe", "1st Place", "Regional", "PECO", "1xOP18-021 4xOP18-061 3xEB02-035 2xOP18-072 4xEB02-017 4xPRB02-005 2xOP18-031 4xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 2xOP18-038"],
 ["Daniel Antichi", "rocks-d-xebec-op17", "12-12", "Europe", "T4", "Regional", "PECO", "1xOP17-039 4xOP08-051 2xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 4xOP17-042 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["Melvinho03", "saint-im-gunko-op18", "12-12", "Europe", "T16", "Regional", "PECO", "1xOP18-060 4xOP18-084 4xOP18-085 4xOP18-083 1xOP13-091 3xOP18-088 4xOP18-119 4xOP18-093 2xOP18-093 4xOP18-064 1xOP18-065 4xOP18-095 4xOP18-096 4xOP15-078 3xOP05-077 4xOP18-097"],
 ["Supah Rouis", "luffy-ace-st30", "12-12", "Europe", "T16", "Regional", "PECO", "1xST30-001 4xOP01-016 1xEB04-002 4xOP12-015 4xST21-014 4xST31-001 4xEB02-017 2xST30-012 2xOP18-031 2xOP15-032 3xOP04-016 4xST31-005 4xOP17-017 2xOP06-018 2xOP06-038 1xOP12-037 3xOP13-040 4xOP18-038"],
 ["SkipTCG", "luffy-ace-st30", "12-12", "Europe", "T16 (8-1)", "Treasure Cup", "PECO", "1xST30-001 4xOP01-016 1xEB04-002 4xOP12-015 4xST21-014 4xST31-001 4xEB02-017 2xST30-012 2xOP18-031 2xOP15-032 3xOP04-016 4xST31-005 4xOP17-017 2xOP06-018 2xOP06-038 1xOP12-037 3xOP13-040 4xOP18-038"],
 ["borsaistrash", "spandam-op18", "12-12", "Europe", "T16", "Regional", "PECO", "1xOP18-079 4xOP18-105 4xOP18-110 4xOP17-109 2xEB05-051 4xOP12-112 2xOP18-109 3xOP17-114 4xOP18-100 2xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 4xOP16-119 3xOP18-113 1xOP17-112 2xOP18-116 2xOP18-117"],
 ["Kitsune", "rocks-d-xebec-op17", "12-12", "Europe", "T16", "Regional", "PECO", "1xOP17-039 3xOP08-051 2xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 1xOP17-041 2xOP17-042 2xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["Marco", "franky-op18", "12-12", "Canada", "1st Place", "Regional", "CartaMagica(900)", "1xOP18-021 4xOP18-061 4xEB02-035 2xOP18-072 4xEB02-017 4xPRB02-005 4xOP18-027 4xOP18-034 4xOP15-078 4xOP09-078 4xOP18-075 4xOP18-076 2xOP18-077 4xOP18-078 2xOP18-038"],
 ["Nathan", "rp-luffy-st10", "12-12", "Canada", "2nd Place", "Regional", "CartaMagica(900)", "1xST10-002 4xEB05-033 2xOP05-067 3xST18-001 4xOP17-074 4xEB01-061 2xP-107 4xOP05-119 4xOP01-016 4xEB04-002 3xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["Thomas Truong", "buggy-op09", "12-12", "Canada", "T4", "Regional", "CartaMagica(900)", "1xOP09-042 4xOP09-056 3xOP18-047 3xOP18-051 4xST25-002 4xST25-004 4xST25-005 4xOP16-056 4xOP09-048 2xOP16-051 4xST25-003 4xEB05-021 3xOP09-051 3xOP18-059 4xOP09-057"],
 ["Bing Chilling", "rp-luffy-st10", "12-12", "Canada", "T4", "Regional", "CartaMagica(900)", "1xST10-002 4xEB05-033 4xST18-001 4xOP17-074 4xEB01-061 2xP-107 4xOP05-119 4xOP01-016 3xOP13-016 3xEB04-002 2xST21-003 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["Griffith", "saint-im-gunko-op18", "12-12", "Canada", "T8", "Regional", "CartaMagica(900)", "1xOP18-060 4xOP18-084 4xOP18-085 1xOP17-081 4xOP18-083 2xOP18-088 4xOP18-119 4xOP18-093 1xOP18-093 1xEB05-034 4xOP17-074 3xOP18-064 1xOP18-065 2xOP18-095 3xOP18-096 4xOP15-078 4xOP05-077 4xOP18-097"],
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
 const [month, day] = monthDay.split("-");
 const date = `2026-${month}-${day}`;
 return { format: "eb05-op18", region: "west", slug, leaderSlug, deckTemplate: slug, title: `${cards[0].name} EB05 + OP18 ${eventType}`, eventName: eventType, eventType, placement, date, author, country, location: country, host, cards };
});

export const eb05WestDec12Dec13DeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05WestDec12Dec13EntrySeeds = entries.map(({ cards, ...entry }) => entry);
