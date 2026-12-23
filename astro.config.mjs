// @ts-check
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
	site: "https://opdeckguide.com",
	trailingSlash: "always",
	redirects: {
		"/meta-analysis/Blue-Black-Mr-0-Crocodile-st38-stats-ST38-Format/": "/meta-analysis/Blue-Black-Mr-0-Crocodile-st38-stats-OP18-Format/",
		"/tournaments-decklists/eb05-op18-west/krieg-op15-eb05-west-12-12-chrismiz7189/": "/tournaments-decklists/eb05-op18-west/law-op14-eb05-eb05-west-12-12-chrismiz7189/",
		"/tournaments-decklists/eb05-op18-west/luffy-op13-eb05-west-12-12-cazza/": "/tournaments-decklists/eb05-op18-west/krieg-op15-eb05-west-12-12-cazza/",
	},
	vite: {
		cacheDir: ".vite-cache",
		resolve: {
			preserveSymlinks: true,
			alias: {
				"astro/entrypoints/prerender": fileURLToPath(
					new URL("./node_modules/astro/dist/entrypoints/prerender.js", import.meta.url),
				),
			},
		},
	},
});
