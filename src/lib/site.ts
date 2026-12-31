import { getExtensions } from "./cards";
import { beginnerGuides, visibleDeckGuides } from "./guides";
import { tournamentDecklistEntries, tournamentFormats } from "./tournamentDecklists";

export const siteUrl = "https://opdeckguide.com";

export const staticSitePaths = [
	"/",
	"/deck-guides/",
	"/meta-analysis/",
	"/meta-analysis/Blue-Black-Mr-0-Crocodile-st38-stats-OP18-Format/",
	"/meta-analysis/Black-Yellow-Spandam-op18-stats-OP18-Format/",
	"/meta-analysis/Blue-Rocks-D-Xebec-op17-stats-OP18-Format/",
	"/meta-analysis/Red-Purple-Luffy-st10-stats-OP18-Format/",
	"/meta-analysis/Saint-Gunko-op18-stats-OP18-Format/",
	"/meta-analysis/meta-evolution-banlist-october-12-2026/",
	"/meta-analysis/Blue-Buggy-op09-stats-EB05-Format/",
	"/meta-analysis/Green-Yellow-Robin-eb05-stats-EB05-Format/",
	"/meta-analysis/Red-Green-Luffy-op13-stats-EB05-Format/",
	"/meta-analysis/ST30-Luffy-Ace-stats-OP17-5/",
	"/meta-analysis/Purple-Kaido-op17-stats-OP17-Format/",
	"/meta-analysis/Yellow-Enel-op05-stats-OP17.5-Format/",
	"/meta-analysis/Purple-Enel-op15-stats-OP17-Format/",
	"/meta-analysis/Monkey-D-Luffy-op17-stats-OP17-Format/",
	"/meta-analysis/Nico-Robin-op09-stats-OP17-Format/",
	"/meta-analysis/Sabo-op13-stats/",
	"/meta-analysis/Rocks-D-Xebec-op17-stats/",
	"/meta-analysis/op16-5-starter-decks-meta-analysis/",
	"/meta-analysis/Green-Dracule-Mihawk-op14-stats/",
	"/meta-analysis/Green-Dracule-Mihawk-op14-stats-OP17-Format/",
	"/meta-analysis/Red-Green-Luffy-op13-stats/",
	"/meta-analysis/Black-Yellow-Marshall-D-Teach-op16-stats/",
	"/meta-analysis/Purple-Yellow-Rosinante-op12-stats/",
	"/meta-analysis/Green-Blue-Luffy-op16-stats/",
	"/meta-analysis/Blue-Yellow-Nami-op11-stats/",
	"/meta-analysis/Purple-Enel-op15-stats/",
	"/meta-analysis/dracule-mihawk-op14-stats-in-op15/",
	"/meta-analysis/enel-op15-stats-in-op15/",
	"/meta-analysis/lucy-op15-stats-in-op15/",
	"/meta-analysis/monkey-d-luffy-op15-stats-in-op15/",
	"/meta-analysis/enel-op05-stats-in-op15/",
	"/meta-analysis/monkey-d-luffy-eb02-stats-in-op15/",
	"/meta-analysis/monkey-d-luffy-op13-stats-in-op15/",
	"/meta-analysis/nami-op11-stats-in-op15/",
	"/meta-analysis/portgas-d-ace-op15-stats/",
	"/meta-analysis/imu-op13-stats-in-op15/",
	"/meta-analysis/Black-Yamato-op16-stats/",
	"/beginner-guides/",
	"/banlist/",
	"/cards-list/",
	"/products/",
	"/products/starter-decks/",
	"/products/expansions/",
	"/products/expansions/op18/",
	"/products/expansions/eb05/",
	"/products/expansions/op17/",
	"/products/expansions/op16/",
	"/products/expansions/op15/",
	"/products/expansions/eb03/",
	"/products/expansions/op14/",
	"/products/expansions/op13/",
	"/products/expansions/prb02/",
	"/products/expansions/op12/",
	"/products/expansions/op11/",
	"/products/expansions/op10/",
	"/products/expansions/eb02/",
	"/products/expansions/op09/",
	"/products/expansions/prb01/",
	"/products/expansions/op08/",
];

export const guidePaths = [...visibleDeckGuides, ...beginnerGuides].map((guide) => guide.href);

export const cardsListPaths = getExtensions().map((extension) => `/cards-list/${extension}/`);

export const tournamentDecklistPaths = [
	"/tournaments-decklists/",
	...tournamentFormats
		.filter((format) => format.slug === "eb05-op18-east")
		.map((format) => `/tournaments-decklists/${format.slug}/`),
];

export const sitemapPaths = [
	...new Set([
		...staticSitePaths,
		...guidePaths,
		...cardsListPaths,
		...tournamentDecklistPaths,
		...tournamentDecklistEntries
			.filter((entry) => entry.viewSlug.startsWith("eb05-op18-"))
			.map((entry) => entry.href),
	]),
];

export const toAbsoluteUrl = (pathname: string) => new URL(pathname, siteUrl).toString();
