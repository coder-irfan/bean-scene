/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        colors: {
          white: "#FFFFFF",
          black: "#000000",
          darkGray: "#1E1E1E",
          lightBrown: "#fdce88",
          mediumGray: "#575757",
          cream: "#FFF9F1",
          orange: "#ffb74c",
          softOrange: "#FFEED8",
          coffeeBrown: "#442808",
        },
      },
      fontFamily: {
        heading: ["Clicker Script", "cursive"],
        body: ["Source Serif 4", "serif"],
      },
      fontSize: {
        subtitle: "clamp(1rem, 2.5vw, 1.4rem)",
        h1: "clamp(1.5rem, 0.9706rem + 10.7059vw, 10rem)",
        h2: "clamp(1.3rem, 3vw, 3.3rem)",
        h3: "clamp(1.1rem, 2vw, 1.3rem)",
        h4: "clamp(1.2rem, 2vw, 1.2rem)",
        description: "clamp(0.85rem, 2vw, 1.2rem)",
      },
      backgroundImage: {
        "hero-bg": "url('/images/hero-bg.webp')",
        "benefit-bg": "url('/images/benefit-bg.webp')",
        "subscribe-bg": "url('/images/subscribe-bg.webp')",
        "footer-bg": "url('/images/footer-bg.webp')",
      },
    },
  },
  plugins: [],
};
