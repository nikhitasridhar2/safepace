module.exports = {
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "backgrounds-groupedprimary": "var(--backgrounds-groupedprimary)",
        fillssecondary: "var(--fillssecondary)",
        grayswhite: "var(--grayswhite)",
        "m-3syslightbackground": "var(--m-3syslightbackground)",
        "m-3syslightprimary": "var(--m-3syslightprimary)",
        "m-3syslightsecondary": "var(--m-3syslightsecondary)",
        "m-3syslightsurface": "var(--m-3syslightsurface)",
        "m3sysdark-high-contrastprimary-fixed":
          "var(--m3sysdark-high-contrastprimary-fixed)",
        "m3sysdarkon-primary": "var(--m3sysdarkon-primary)",
        "m3syslighton-primary": "var(--m3syslighton-primary)",
        "m3syslighton-primary-container":
          "var(--m3syslighton-primary-container)",
        "m3syslighton-primary-fixed-variant":
          "var(--m3syslighton-primary-fixed-variant)",
        "m3syslighton-secondary": "var(--m3syslighton-secondary)",
        "m3syslighton-secondary-container":
          "var(--m3syslighton-secondary-container)",
        "m3syslighton-surface": "var(--m3syslighton-surface)",
        "m3syslighton-surface-variant": "var(--m3syslighton-surface-variant)",
        "m3syslightprimary-container": "var(--m3syslightprimary-container)",
        "m3syslightsecondary-container": "var(--m3syslightsecondary-container)",
        "m3syslightsurface-container-high":
          "var(--m3syslightsurface-container-high)",
        "m3syslightsurface-tint": "var(--m3syslightsurface-tint)",
        "vibrant-fillsdarkvibrant-primary":
          "var(--vibrant-fillsdarkvibrant-primary)",
        "vibrant-labelsdarkvibrant-tertiary":
          "var(--vibrant-labelsdarkvibrant-tertiary)",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        "body-base": "var(--body-base-font-family)",
        "body-link": "var(--body-link-font-family)",
        "body-small": "var(--body-small-font-family)",
        "m3-body-large": "var(--m3-body-large-font-family)",
        "m3-body-medium": "var(--m3-body-medium-font-family)",
        "m3-display-medium-emphasized":
          "var(--m3-display-medium-emphasized-font-family)",
        "m3-headline-medium-emphasized":
          "var(--m3-headline-medium-emphasized-font-family)",
        "m3-label-large": "var(--m3-label-large-font-family)",
        "m3-label-medium": "var(--m3-label-medium-font-family)",
        "m3-label-small": "var(--m3-label-small-font-family)",
        "m3-title-large": "var(--m3-title-large-font-family)",
        "m3-title-medium": "var(--m3-title-medium-font-family)",
        "single-line-body-base": "var(--single-line-body-base-font-family)",
        sans: [
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
  darkMode: ["class"],
};
