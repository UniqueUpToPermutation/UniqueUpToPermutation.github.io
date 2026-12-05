import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#3d5a80",
        accent: "#ee6c4d",
      },
    },
  },
  plugins: [],
};

export default config;
