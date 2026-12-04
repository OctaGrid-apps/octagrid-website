// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://octagrid.org',
	output: 'static',
	build: {
		// One page only, so a separate stylesheet would just cost an extra request.
		inlineStylesheets: 'always',
	},
	security: {
		// Not applied by `astro dev`: check CSP changes with `astro build` + `astro preview`.
		// Inline style="" attributes are blocked; use classes.
		csp: true,
	},
	markdown: {
		// Shiki's inline styles conflict with the CSP above.
		syntaxHighlight: false,
	},
	// Each family also needs a <Font cssVariable="..."> in src/layouts/Base.astro.
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Inter',
			cssVariable: '--font-inter',
			weights: ['100 900'],
			subsets: ['latin', 'cyrillic', 'latin-ext'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			// Google Fonts has no Cyrillic subset for Space Grotesk.
			provider: fontProviders.google(),
			name: 'Space Grotesk',
			cssVariable: '--font-space-grotesk',
			weights: ['300 700'],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['sans-serif'],
		},
	],
	integrations: [
		sitemap(),
		icon({
			// Only listed icons are bundled; using any other one fails the build.
			include: {
				// Same icon set as the OctaGrid app
				fluent: [
					'agents-24-regular',
					'arrow-download-24-regular',
					'arrow-maximize-20-regular',
					'arrow-right-24-regular',
					'arrow-sync-24-regular',
					'box-24-regular',
					'bug-24-regular',
					'chevron-down-24-regular',
					'content-settings-24-regular',
					'cube-24-regular',
					'dashboard-20-regular',
					'database-24-regular',
					'desktop-24-regular',
					'extension-24-regular',
					'folder-zip-24-regular',
					'globe-24-regular',
					'home-24-regular',
					'layer-24-regular',
					'lock-closed-24-regular',
					'pause-24-regular',
					'people-24-regular',
					'play-24-regular',
					'play-circle-24-regular',
					'print-24-regular',
					'server-24-regular',
					'settings-24-regular',
					'shield-24-regular',
					'stop-24-regular',
					'text-bullet-list-square-clock-24-regular',
					'warning-24-regular',
					'wifi-1-24-regular',
					'window-console-20-regular',
				],
				'fa7-brands': ['github', 'windows'],
			},
		}),
	],
});
