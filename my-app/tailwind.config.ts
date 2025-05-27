import {nextui} from '@nextui-org/theme';
import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/components/(slider|popover).js"
  ],
  theme: {
    extend: {
      colors: {
        navbar: '#9F8A64', // Define your custom color
        logincolor: '#B59F78',
        bg1: '#DBAD84',
        primary: '#4F46E5', // Indigo-600
        accent: '#F59E0B',  // Amber-400
        background: '#F8FAFC', // Slate-50
        text: '#0F172A',    // Slate-900
        electricPurple: '#A259FF',
        bubblegumPink: '#FF66B3',
        neonLime: '#CCFF00',
        deepNavy: '#1B1F3B',
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        tangerine: ['Tangerine', 'cursive'],
      },
    },
  },
  plugins: [nextui(),
  ],
} satisfies Config;
