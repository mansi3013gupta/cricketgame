import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				// Cricket Pack Tiers
				bronze: {
					DEFAULT: 'hsl(var(--bronze))',
					glow: 'hsl(var(--bronze-glow))'
				},
				silver: {
					DEFAULT: 'hsl(var(--silver))',
					glow: 'hsl(var(--silver-glow))'
				},
				gold: {
					DEFAULT: 'hsl(var(--gold))',
					glow: 'hsl(var(--gold-glow))'
				},
				// Card Rarities
				common: {
					DEFAULT: 'hsl(var(--common))',
					glow: 'hsl(var(--common-glow))'
				},
				rare: {
					DEFAULT: 'hsl(var(--rare))',
					glow: 'hsl(var(--rare-glow))'
				},
				epic: {
					DEFAULT: 'hsl(var(--epic))',
					glow: 'hsl(var(--epic-glow))'
				},
				legendary: {
					DEFAULT: 'hsl(var(--legendary))',
					glow: 'hsl(var(--legendary-glow))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'pack-shake': 'packShake 0.5s ease-in-out infinite alternate',
				'pack-glow': 'packGlow 2s ease-in-out infinite alternate',
				'card-reveal': 'cardReveal 0.6s ease-out forwards',
				'sparkle': 'sparkle 1s ease-in-out infinite',
				'bounce-slow': 'bounce 1s infinite',
				'pulse-slow': 'pulse 2s ease-in-out infinite'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
