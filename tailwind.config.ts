import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],

  theme: {
    extend: {
      colors: {
        primary: "#FF6200",
        peach: "#FFBF96",

        gray: {
          100: "#F5F5F5",
        },

        black: "#000000",
        white: "#FFFFFF",
      },
    },
  },

  plugins: [],
};

export default config;
