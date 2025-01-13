import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        golden: "#F4DF83",
        goldenlite: "#FFF3D4",
        bg: "#FAFAFA,",
        borderline: "#B57A3A",
      },
      backgroundImage: {
        backgroundlinear:
          "linear-gradient(90deg, #AD7B3C 0%, #F3E88A 39%, #F3E88A 62%, #AD7B3C 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
