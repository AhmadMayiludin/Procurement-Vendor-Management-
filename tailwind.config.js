export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        ink: "#152033",
        marine: "#1f4f63",
        mint: "#2d9a8d",
        amberline: "#c9842b",
        paper: "#f6f8fb"
      },
      boxShadow: {
        soft: "0 14px 35px rgba(21, 32, 51, 0.08)"
      }
    }
  },
  plugins: []
};
