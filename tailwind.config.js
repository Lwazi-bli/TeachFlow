/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ms: {
          blue: "#0078D4",
          bg: "#FFFFFF",
          surface: "#F5F5F5",
          text: "#323130",
          muted: "#605E5C",
          border: "#E1DFDD",
          success: "#107C10",
          warning: "#FFB900",
          error: "#D13438",
        },
      },
      fontFamily: {
        ui: ["Segoe UI", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        book: ["Georgia", "Times New Roman", "serif"],
        mono: ["Consolas", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        DEFAULT: "2px",
      },
    },
  },
  plugins: [],
};

