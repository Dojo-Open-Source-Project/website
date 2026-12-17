// @ts-check

import { unified } from "@astrojs/markdown-remark";
import sitemap from "@astrojs/sitemap";
import starlight from "@astrojs/starlight";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import starlightBlog from "starlight-blog";
import starlightImageZoom from "starlight-image-zoom";
import { ion } from "starlight-ion-theme";

// https://astro.build/config
export default defineConfig({
	site: "https://dojo-osp.org",

	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: "IBM Plex Sans",
			cssVariable: "--font-plex",
			weights: [400, 600, 700],
			styles: ["normal"],
			subsets: ["latin"],
		},
		{
			provider: fontProviders.fontsource(),
			name: "Anton",
			cssVariable: "--font-anton",
			weights: [400],
			subsets: ["latin"],
		},
	],

	prefetch: {
		prefetchAll: true,
	},

	markdown: {
		processor: unified(),
	},

	integrations: [
		starlight({
			title: "Dojo Open Source Project",
			customCss: ["./src/styles/docs.css"],
			components: {
				Head: "./src/components/docs/Head.astro",
			},
			expressiveCode: {
				themes: ["github-dark"],
				defaultProps: { frame: "none", wrap: true },
				styleOverrides: {
					borderRadius: "3px",
					borderColor: "#45453f",
					codeBackground: "#1c1c19",
					frames: { frameBoxShadowCssValue: "none" },
				},
			},
			logo: {
				src: "./src/assets/dojo.svg",
			},
			social: [
				{
					icon: "telegram",
					label: "Telegram",
					href: "https://t.me/samourai_dojo",
				},
				{
					icon: "github",
					label: "GitHub",
					href: "https://github.com/Dojo-Open-Source-Project/",
				},
				{
					icon: "x.com",
					label: "X.com",
					href: "https://x.com/PavelTheCoder/",
				},
			],
			sidebar: [
				{
					label: "Installing Dojo",
					items: [
						{ label: "Requirements", slug: "install/requirements" },
						{
							label: "Install dependencies",
							slug: "install/install-dependencies",
						},
						{
							label: "Create segregated user",
							slug: "install/segregated-user",
						},
						{
							label: "Download and verify Dojo",
							slug: "install/download-and-verify",
						},
						{ label: "Configure Dojo", slug: "install/configure-dojo" },
						{ label: "Install Dojo", slug: "install/install-dojo" },
						{
							label: "Monitoring syncing status",
							slug: "install/monitoring-syncing-status",
						},
					],
				},
				{
					label: "Using Dojo",
					items: [
						{
							label: "Dojo Maintenance Tool",
							slug: "usage/dojo-maintenance-tool",
						},
						{
							label: "General usage practice",
							slug: "usage/general-usage-practice",
						},
						{
							label: "Common terminal commands",
							slug: "usage/common-terminal-commands",
						},
						{
							label: "Personal block explorer",
							slug: "usage/personal-block-explorer",
						},
						{ label: "Healthy logs", slug: "usage/healthy-logs" },
						{
							label: "Viewing and editing configuration files",
							slug: "usage/view-edit-config-files",
						},
						{ label: "Updating Dojo", slug: "usage/updating-dojo" },
					],
				},
				{
					label: "Advanced usage",
					items: [
						{
							label: "Electrum server (indexer)",
							slug: "advanced/indexer-setups",
						},
						{
							label: "Bitcoind setups",
							slug: "advanced/bitcoind-setups",
						},
						{
							label: "Explorer, API, and Soroban options",
							slug: "advanced/explorer-api-soroban-options",
						},
						{
							label: "Performance and policy tuning",
							slug: "advanced/performance-policy-tuning",
						},
						{
							label: "Tor, network, and testnet",
							slug: "advanced/tor-network-testnet",
						},
					],
				},
				{
					label: "API Docs",
					collapsed: true,
					items: [{ autogenerate: { directory: "api", collapsed: true } }],
				},
			],
			plugins: [
				ion({ icons: {}, useCustomECTheme: false }),
				starlightBlog({
					title: "Releases",
					postCount: 5,
					recentPostCount: 5,
					prefix: "releases",
				}),
				starlightImageZoom(),
			],
		}),
		sitemap(),
	],

	vite: {
		plugins: [tailwindcss()],
	},
});
