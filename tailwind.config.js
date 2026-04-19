import forms from '@tailwindcss/forms'
import containerQueries from '@tailwindcss/container-queries'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface-container-lowest": "#ffffff",
        "on-secondary": "#ffffff",
        "inverse-surface": "#2d2438",
        "on-secondary-fixed-variant": "#52267F",
        "outline-variant": "#d5c8e0",
        "tertiary-fixed": "#e8dff2",
        "surface-container": "#f3f0f7",
        "on-primary-fixed": "#2a1145",
        "inverse-on-surface": "#f5f0fa",
        "on-tertiary": "#ffffff",
        "surface-container-highest": "#e8e4ee",
        "on-surface": "#1c1625",
        "secondary-fixed-dim": "#c9a6e8",
        "on-primary-container": "#d4b8f0",
        "surface-bright": "#fcfaff",
        "error": "#ba1a1a",
        "primary-container": "#3a1260",
        "surface-container-high": "#eeeaf4",
        "on-tertiary-fixed-variant": "#52267F",
        "on-tertiary-fixed": "#2a1145",
        "primary-fixed": "#ead6ff",
        "tertiary": "#7a5fa0",
        "tertiary-fixed-dim": "#c9a6e8",
        "primary": "#52267F",
        "error-container": "#ffdad6",
        "primary-fixed-dim": "#d4b8f0",
        "secondary-fixed": "#ead6ff",
        "on-primary": "#ffffff",
        "surface-tint": "#7644a8",
        "on-error": "#ffffff",
        "on-secondary-container": "#52267F",
        "secondary": "#52267F",
        "on-error-container": "#93000a",
        "on-primary-fixed-variant": "#6b3d99",
        "surface-container-low": "#f8f5fc",
        "outline": "#7d6e8a",
        "surface-dim": "#ddd8e3",
        "inverse-primary": "#d4b8f0",
        "background": "#fcfaff",
        "on-background": "#1c1625",
        "on-secondary-fixed": "#2a1145",
        "surface-variant": "#e8e4ee",
        "secondary-container": "#52267F",
        "surface": "#fcfaff",
        "on-tertiary-container": "#52267F",
        "on-surface-variant": "#4d4358",
        "tertiary-container": "#c9a6e8",
        "accent-purple": "#9b6dc7",
        "accent-lavender": "#c9a6e8"
      },
      borderRadius: {
        "DEFAULT": "1rem",
        "lg": "2rem",
        "xl": "3rem",
        "full": "9999px"
      },
      fontFamily: {
        "headline": ["Epilogue", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "oswald": ["Oswald", "sans-serif"],
        "script": ["Dancing Script", "cursive"]
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'spin-slow': 'spin-slow 15s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        }
      }
    }
  },
  plugins: [
    forms,
    containerQueries
  ],
}
