import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#07070A",
        night: "#0B0B10",
        gold: "#C9A65D",
        sand: "#E7DEC8",
        mist: "rgba(255,255,255,0.08)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(201,166,93,0.35), 0 10px 30px rgba(0,0,0,0.55)"
      },
      borderRadius: {
        xl2: "1.25rem"
      }
    },
  },
  plugins: [],
} satisfies Config;
