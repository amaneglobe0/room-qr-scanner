/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        green: {
          dark:  "#1e2d1f",
          mid:   "#2d4a35",
          light: "#3a5a40",
          pale:  "#e8ede9",
        },
        accent: "#c8a96e",
        cream:  "#f2f1ec",
        card:   "#ffffff",
        border: "#e0dfd8",
        muted:  "#888888",
      },
      maxWidth: {
        mobile: "480px",
      },
      height: {
        topbar: "58px",
        bottomnav: "62px",
      },
      borderRadius: {
        card: "14px",
        sm: "10px",
      },
      boxShadow: {
        card: "0 2px 12px rgba(0,0,0,0.07)",
        md: "0 4px 20px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};
