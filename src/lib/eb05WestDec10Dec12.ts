import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Keep submitted quantities exactly as provided, including repeated codes.
const rows = [
 ["Jpeggs_", "enel-op15-op17", "12-12", "Europe", "2nd Place", "Regional", "PECO", "1xOP15-058 4xOP12-071 4xOP15-061 3xOP15-067 4xOP15-068 1xOP15-071 3xST10-010 2xOP09-072 1xOP10-072 1xOP15-060 4xOP15-118 4xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["Jay", "spandam-op18", "12-12", "Europe", "T8", "Regional", "PECO", "1xOP18-079 4xOP18-105 4xOP17-109 3xEB05-051 3xEB04-058 3xOP17-114 4xOP18-100 4xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 4xOP16-119 4xOP18-113 2xOP17-112 4xOP18-116 2xOP18-117"],
 ["Roberto Scuderi", "rocks-d-xebec-op17", "12-12", "Europe", "T8", "Regional", "PECO", "1xOP17-039 3xOP08-051 2xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 2xOP17-042 3xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["Cazza", "krieg-op15", "12-12", "Europe", "T8", "Regional", "PECO", "1xOP15-001 4xOP15-009 2xOP15-011 2xOP15-003 4xOP15-017 4xOP15-007 4xOP15-008 4xOP15-026 4xOP15-028 4xOP17-023 4xOP15-023 4xOP15-025 4xOP15-037 4xOP15-038 2xOP08-036"],
 ["Fen0w", "sabo-op13", "12-12", "Europe", "53th (8-2)", "Regional", "PECO", "1xOP13-004 1xOP17-084 4xOP17-080 4xOP17-082 1xOP17-083 4xOP17-087 4xOP17-095 3xOP18-092 4xOP17-089 4xEB05-047 3xOP15-088 3xOP17-119 4xOP17-093 2xOP01-016 2xST01-011 1xEB05-006 2xEB04-007 1xOP14-096 1xOP18-094 2xOP04-016"],
 ["marshmellorcr", "franky-op18", "12-12", "Europe", "T16 (8-1)", "Treasure Cup", "PECO", "1xOP18-021 4xOP18-061 3xEB02-035 2xOP18-072 4xEB02-017 4xPRB02-005 2xOP18-031 4xOP18-027 4xOP18-034 1xOP18-029 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 2xOP18-077 3xOP18-078 2xOP18-038"],
 ["MINT", "rosinante-op12", "12-12", "Canada", "1st (8-0)", "Treasure Cup", "CartaMagica", "1xOP12-061 4xOP16-064 3xST10-010 4xP-093 1xOP14-061 4xEB04-038 4xOP16-065 3xOP12-108 4xP-088 4xEB04-058 1xEB03-062 1xOP13-076 4xOP15-078 4xOP17-076 4xOP16-078 1xOP07-076 4xOP12-115"],
 ["Lozi", "rocks-d-xebec-op17", "12-12", "Canada", "2nd Place", "Treasure Cup", "CartaMagica", "1xOP17-039 4xOP08-051 4xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 2xOP17-042 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["lovette", "franky-op18", "12-12", "Canada", "T8 (8-1)", "Treasure Cup", "CartaMagica", "1xOP18-021 4xOP18-061 3xEB02-035 1xOP18-072 1xEB02-061 4xEB02-017 3xPRB02-005 2xOP18-031 4xOP18-027 4xOP18-034 4xOP15-078 4xOP09-078 4xOP18-075 4xOP18-076 1xOP18-077 4xOP18-078 3xOP18-038"],
 ["Andy Wu", "nico-robin-eb05", "12-12", "Canada", "T8", "Regional", "CartaMagica(900)", "1xEB05-010 4xOP09-106 3xOP13-113 3xEB05-050 4xEB05-057 4xOP17-109 4xOP12-112 3xEB05-052 3xEB04-058 4xEB05-055 3xOP17-114 1xOP17-112 3xOP18-031 4xEB05-016 3xOP17-022 4xOP14-118"],
 ["Joshua Cao", "buggy-op09", "12-12", "Canada", "T16", "Regional", "CartaMagica(900)", "1xOP09-042 4xOP09-056 2xOP17-050 3xOP18-047 3xOP18-051 2xOP17-054 2xST25-002 4xST25-005 3xPRB02-008 4xOP16-056 4xOP09-048 4xST25-003 4xEB05-021 2xOP09-051 4xOP18-059 4xOP09-057 1xOP16-058"],
 ["Eric Q", "rosinante-op12", "12-12", "Canada", "T8 (10-3)", "Regional", "CartaMagica(900)", "1xOP12-061 4xOP16-064 3xST10-010 4xP-093 1xOP14-061 4xEB04-038 4xOP16-065 4xOP12-108 4xP-088 4xEB04-058 1xEB03-062 4xOP15-078 4xEB05-040 4xOP16-078 1xOP07-076 4xOP12-115"],
 ["Nico Fernando", "rp-luffy-st10", "12-12", "Canada", "T32 (8-2)", "Regional", "CartaMagica(900)", "1xST10-002 4xEB05-033 2xOP05-067 2xST18-001 4xOP17-074 4xEB01-061 2xP-107 4xOP05-119 4xOP01-016 2xOP13-015 2xEB04-002 4xEB03-010 4xEB04-007 4xOP15-078 4xOP09-078 4xST31-005"],
 ["Kaido", "franky-op18", "12-12", "USA", "T8 (11-2)", "Regional", "VersusGames", "1xOP18-021 2xOP15-069 4xOP18-061 3xEB02-035 2xOP18-072 4xEB02-017 4xPRB02-005 2xOP18-031 4xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078"],
 ["Jaden Rey", "spandam-op18", "12-12", "USA", "T8 (11-2)", "Regional", "VersusGames", "1xOP18-079 4xOP18-105 4xOP17-109 3xEB05-051 4xOP12-112 3xOP17-114 4xOP18-100 4xOP18-103 1xOP18-098 4xOP18-099 1xOP18-104 1xOP18-106 1xOP18-111 1xOP18-112 4xOP16-119 4xOP18-113 2xOP17-112 3xOP18-116 2xOP18-117"],
 ["Sean(Duel_Threats)", "enel-op15-op17", "12-12", "USA", "T32 (8-2)", "Regional", "VersusGames", "1xOP15-058 4xOP12-071 4xOP15-061 3xOP15-066 4xOP15-067 2xST10-010 1xOP09-072 3xOP12-063 1xOP10-067 4xOP15-118 1xOP13-076 4xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 3xOP05-077"],
 ["chrismiz7189", "law-op14-eb05", "12-12", "USA", "NA (7-3)", "Regional", "VersusGames", "1xOP14-001 2xOP14-010 4xOP14-013 3xOP15-009 4xOP14-004 4xOP14-011 2xEB05-006 2xOP18-011 2xOP07-005 4xOP14-002 2xOP17-016 4xPRB02-003 4xEB05-001 2xOP14-015 3xOP14-009 4xOP17-005 4xOP14-019"],
 ["Gabylidades", "luffy-op13", "12-12", "USA", "T8 (7-1)", "Treasure Cup", "VersusGames", "1xOP13-001 4xOP01-016 2xST21-003 4xEB04-007 4xEB02-017 2xOP18-026 4xOP14-031 4xOP18-031 4xOP13-027 1xOP15-032 4xOP18-034 4xOP18-118 4xST31-005 1xOP12-037 4xOP05-038 4xOP08-036"],
 ["Lucas Edgar", "franky-op18", "12-12", "USA", "1st (8-0)", "SB", "CardHeaven", "1xOP18-021 4xOP18-061 2xST26-003 4xEB02-035 2xEB02-061 4xEB02-017 3xST30-012 4xOP18-027 4xOP18-034 4xOP15-078 4xOP09-078 4xOP18-075 4xOP18-076 4xOP18-078 3xOP18-038"],
 ["KeyLlua", "buggy-op09", "12-12", "Australia", "1st (24-0)", "SB", "GoodGames Morley", "1xOP09-042 4xOP09-056 2xOP18-051 2xOP17-054 4xST25-002 4xST25-005 4xOP16-056 4xOP09-048 2xOP12-049 1xP-084 4xST25-003 4xEB05-021 3xOP09-051 2xOP18-059 4xOP09-057 2xOP09-060 2xOP16-058 2xOP06-058"],
 ["Kirko", "rocks-d-xebec-op17", "12-12", "Australia", "1st (5-0)", "SB", "Battle City Collectors", "1xOP17-039 3xOP08-051 2xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 1xEB05-028 2xOP17-042 2xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["AD", "luffy-ace-st30", "12-12", "USA", "1st (4-0)", "SB", "LGS", "1xST30-001 4xOP01-016 4xEB04-002 4xOP12-015 4xST21-014 4xST31-001 4xEB02-017 4xST30-012 4xOP04-016 2xOP12-018 4xST31-005 4xOP17-017 1xST21-017 2xOP12-037 3xOP13-040 2xOP18-038"],
 ["chest95", "rocks-d-xebec-op17", "12-11", "Spain", "1st (5-0)", "SB", "GeekLogiaShop", "1xOP17-039 3xOP08-051 2xOP17-050 4xOP17-045 4xOP17-052 4xOP17-054 2xOP17-042 2xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 1xOP14-049 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["Harrison", "sugar-op10", "12-11", "UK", "1st (4-0)", "SB", "LGS", "1xOP10-003 3xOP10-065 2xEB05-034 1xOP10-062 4xOP10-072 3xOP14-068 3xOP10-071 2xOP14-069 4xEB05-004 2xOP09-004 2xOP13-076 4xOP15-078 4xOP17-076 4xOP10-078 4xOP07-076 4xOP14-078 4xOP10-018"],
 ["OneTrickDragon", "nico-robin-eb05", "12-11", "Europe", "1st (5-0)", "SB", "LGS", "1xEB05-010 4xOP09-106 3xOP13-113 3xEB05-050 3xEB05-057 4xOP17-109 3xOP12-112 3xEB05-052 2xEB04-058 4xEB05-055 3xOP17-114 2xEB04-018 3xOP18-031 2xOP13-031 4xEB05-016 3xOP17-022 4xOP14-118"],
 ["Winchester", "buggy-op09", "12-10", "Germany", "1st Place", "SB", "Nextturncard(17)", "1xOP09-042 4xOP09-056 4xST25-001 4xST25-002 4xST25-005 2xEB05-028 3xOP17-046 4xOP09-048 1xOP12-049 4xST33-004 2xP-084 4xST25-003 4xEB05-021 4xOP09-051 4xOP09-057 2xOP06-058"],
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

export const eb05WestDec10Dec12DeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05WestDec10Dec12EntrySeeds = entries.map(({ cards, ...entry }) => entry);
