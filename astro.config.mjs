// @ts-check
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
	site: "https://kadaradam.dev",
	trailingSlash: "always",
	fonts: [
		{
			provider: fontProviders.google(),
			name: "Young Serif",
			cssVariable: "--serif",
			weights: [400],
			styles: ["normal"],
			fallbacks: ["Georgia", "serif"],
		},
		{
			provider: fontProviders.google(),
			name: "Hanken Grotesk",
			cssVariable: "--sans",
			weights: ["400 600"],
			styles: ["normal"],
			fallbacks: ["system-ui", "sans-serif"],
		},
	],
});
