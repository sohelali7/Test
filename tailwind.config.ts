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
        customPurple: "#1D052C",
        customLightPurple:"#AF5AD0",
        lightPink:"#F6F0E5",
        skyBlue:"#1DC5C4",
        lightGray:"#F2F2F2",
        darkBlue:"#103883"
    
      },
    },
  },
  plugins: [],
};
export default config;
