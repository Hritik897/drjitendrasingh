/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.json"
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0b3b60",
          dark: "#082d4a",
          light: "#124c78"
        },
        teal: {
          brand: "#0f6b82",
          bright: "#2cb1bd",
          soft: "#e6f4f8"
        },
        surface: {
          blue: "#eaf3fa",
          ice: "#f4f8fc"
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', "system-ui", "-apple-system", "sans-serif"]
      },
      boxShadow: {
        card: "0 6px 24px -6px rgba(11, 59, 96, 0.08)",
        soft: "0 10px 30px -10px rgba(11, 59, 96, 0.12)"
      }
    }
  },
  plugins: []
};
