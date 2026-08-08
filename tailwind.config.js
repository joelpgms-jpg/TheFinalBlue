module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#072147",
          600: "#0b3562"
        },
        accent: {
          gold: "#D4A84A"
        }
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        "soft-glow": "0 6px 30px rgba(10,15,40,0.6)"
      }
    }
  },
  plugins: []
};