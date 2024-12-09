import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navbar: '#9F8A64', // Define your custom color
        logincolor: '#B59F78',
        bg1: '#DBAD84',
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        tangerine: ['Tangerine', 'cursive'],
      },
    },
  },
  plugins: [],
} satisfies Config;
