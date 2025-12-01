/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				// Custom colors for "Backend Engineer" aesthetic
				terminal: {
					black: '#0d1117',
					dark: '#161b22',
					gray: '#21262d',
					light: '#c9d1d9',
					green: '#2ea043',
					blue: '#58a6ff',
					amber: '#d29922',
					red: '#f85149',
				}
			},
			fontFamily: {
				mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
				sans: ['Inter', 'system-ui', 'sans-serif'],
			}
		},
	},
	plugins: [],
	darkMode: 'class',
}
