import { buildCardIndex, getClassicCardImage } from "./cards";

const catalog = new Map(buildCardIndex().filter(card => !card.edition).map(card => [card.code, card]));
// Keep quantities and repeated codes exactly as submitted.
const rows = [
 ["Shohei", "franky-op18", "1st (12-0)", "Regional", "Bandai(Tokyo)", "1xOP18-021 4xOP18-061 3xEB02-035 2xOP18-072 4xEB02-017 3xPRB02-005 2xOP18-031 4xOP18-027 4xOP18-034 4xOP15-078 4xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 2xOP18-038"],
 ["Ronaujiko", "buggy-op09", "2nd Place", "Regional", "Bandai(Tokyo)", "1xOP09-042 4xOP09-056 2xOP18-047 4xOP18-053 4xOP10-045 3xST25-002 4xST25-005 4xOP16-056 4xOP09-048 4xST25-003 4xEB05-021 3xOP09-051 3xOP18-059 4xOP09-057 3xOP09-060"],
 ["Karata", "enel-op15-op17", "T4", "Regional", "Bandai(Tokyo)", "1xOP15-058 4xOP12-071 4xOP15-061 4xOP15-066 4xOP15-067 1xST10-010 2xOP09-072 1xOP10-067 1xOP15-060 4xOP15-118 1xOP13-076 4xOP15-074 4xOP15-075 4xOP15-076 4xOP15-077 4xOP15-078 4xOP05-077"],
 ["Onigiri", "buggy-op09", "T8", "Regional", "Bandai(Tokyo)", "1xOP09-042 4xOP09-056 4xOP18-047 2xOP18-051 4xOP18-053 1xOP17-054 4xST25-002 4xST25-004 4xOP16-056 4xOP09-048 1xOP16-051 4xST25-003 4xEB05-021 2xOP09-051 4xOP18-059 4xOP09-057"],
 ["HAse", "buggy-op09", "T8", "Regional", "Bandai(Tokyo)", "1xOP09-042 4xOP09-056 4xOP18-047 3xOP18-051 3xOP18-053 4xST25-002 4xST25-004 2xST25-005 4xOP16-056 4xOP09-048 4xST25-003 4xEB05-021 2xOP09-051 4xOP18-059 4xOP09-057"],
 ["TIGHT", "sabo-op13", "T8", "Regional", "Bandai(Tokyo)", "1xOP13-004 2xOP17-084 4xOP17-080 4xOP17-082 4xOP17-087 4xOP17-095 4xOP18-092 4xEB05-047 4xOP17-089 3xOP15-088 3xOP17-119 4xOP17-093 4xST01-011 2xOP04-016 4xEB05-009"],
 ["ojaru", "rocks-d-xebec-op17", "T8", "Regional", "Bandai(Tokyo)", "1xOP17-039 4xOP08-051 4xOP17-045 4xOP17-052 4xOP17-054 1xEB05-028 3xOP17-042 2xOP17-044 4xOP17-046 4xOP17-049 4xOP17-040 4xOP17-048 4xOP17-118 4xOP17-055 4xOP17-056"],
 ["aniizon", "saint-im-gunko-op18", "T16 (8-1)", "Regional", "Bandai(Tokyo)", "1xOP18-060 4xOP18-084 4xOP18-085 2xOP13-089 4xOP18-083 4xOP18-088 4xOP18-119 4xOP18-093 2xOP18-093 4xEB05-034 4xOP18-064 2xOP18-065 4xOP18-095 4xOP18-096 4xOP18-097"],
 ["Bin", "law-op14-eb05", "1st Place", "EGB", "BigHornTCG", "1xOP14-001 2xOP14-010 4xOP14-013 4xOP15-009 1xST21-003 4xOP14-004 3xOP14-011 2xOP18-011 4xOP14-002 3xOP17-016 4xPRB02-003 4xEB05-001 2xOP14-007 2xOP14-015 3xOP14-009 4xOP17-005 4xOP14-019"],
 ["Taroto", "franky-op18", "1st (4-0)", "FS", "Tomakomai", "1xOP18-021 4xOP18-061 4xEB02-035 4xOP18-072 4xEB02-017 3xPRB02-005 3xOP18-027 1xOP15-032 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 4xOP18-077 2xOP18-078 2xOP18-038"],
 ["Roto", "franky-op18", "1st Place", "FS", "DragonStar", "1xOP18-021 4xOP18-061 4xEB02-035 4xOP18-072 1xEB02-061 4xEB02-017 2xPRB02-005 4xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 2xOP18-038"],
 ["nya0423", "franky-op18", "1st (6-2)", "ShopEvent", "ShippohaiCup", "1xOP18-021 4xOP18-061 4xEB02-035 4xOP18-072 1xEB02-061 4xEB02-017 2xOP18-031 4xOP18-027 4xOP18-034 4xOP15-078 3xOP09-078 4xOP18-075 4xOP18-076 3xOP18-077 3xOP18-078 2xOP18-038"],
];

const entries = rows.map(([author, leaderSlug, placement, eventType, host, text]) => {
 const cards = text.split(" ").map((item, index) => {
  const [quantity, code] = item.split("x");
  const card = catalog.get(code);
  const img = getClassicCardImage(code) ?? card?.fullUrl;
  if (!img) throw new Error(`Missing card image for ${code}`);
  return { code, count: Number(quantity), name: card?.name ?? code, img, role: index === 0 ? "Leader" : "Character" };
 });
 const slug = `${leaderSlug}-eb05-east-dec05-${author.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
 return { format: "eb05-op18", region: "east", slug, leaderSlug, deckTemplate: slug, title: `${cards[0].name} EB05 + OP18 ${eventType}`, eventName: eventType, eventType, placement, date: "2026-12-05", author, country: "Japan", location: "Japan", host, cards };
});

export const eb05EastDec05DeckTemplates = Object.fromEntries(entries.map(entry => [entry.slug, entry.cards]));
export const eb05EastDec05EntrySeeds = entries.map(({ cards, ...entry }) => entry);
export const eb05EastDec05Leaders = {
 "franky-op18": { slug: "franky-op18", code: "OP18-021", name: "Franky", format: "eb05-op18", color: "Green / Purple", imageSrc: "/assets/guides/Franky op18.png", href: "/deck-guides/" },
 "buggy-op09": { slug: "buggy-op09", code: "OP09-042", name: "Buggy", format: "eb05-op18", color: "Blue", imageSrc: "/assets/guides/BuggY OP09.webp", href: "/deck-guides/buggy-op09-eb05/" },
 "enel-op15-op17": { slug: "enel-op15-op17", code: "OP15-058", name: "Enel", format: "eb05-op18", color: "Purple / Yellow", imageSrc: "/assets/guides/enel-op15.png", href: "/deck-guides/" },
 "sabo-op13": { slug: "sabo-op13", code: "OP13-004", name: "Sabo", format: "eb05-op18", color: "Red / Black", imageSrc: "/assets/guides/Sabo OP13-004.png", href: "/deck-guides/sabo-op13-format-op17/" },
 "rocks-d-xebec-op17": { slug: "rocks-d-xebec-op17", code: "OP17-039", name: "Rocks.D.Xebec", format: "eb05-op18", color: "Blue / Purple", imageSrc: "/assets/guides/Rocks.DXebec op17.png", href: "/deck-guides/" },
 "saint-im-gunko-op18": { slug: "saint-im-gunko-op18", code: "OP18-060", name: "Saint Gunko", format: "eb05-op18", color: "Purple", imageSrc: "/assets/guides/Gunko OP18.png", href: "/deck-guides/" },
 "law-op14-eb05": { slug: "law-op14-eb05", code: "OP14-001", name: "Trafalgar Law", format: "eb05-op18", color: "Red", imageSrc: "/assets/guides/trafalgar-law-op14.png", href: "/deck-guides/trafalgar-law-op14-eb05/" },
};
