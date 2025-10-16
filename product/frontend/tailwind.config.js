/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // ✅ Covers all your React files
  ],
  theme: {
    extend: {
      colors: {
        neonBlue: "#3b82f6",
        neonViolet: "#8b5cf6",
        darkBg: "#0f172a",
      },
      boxShadow: {
        neon: "0 0 20px rgba(139, 92, 246, 0.5)",
      },
      backgroundImage: {
        "radial-gradient": "radial-gradient(circle at center, #1e3a8a, #0f172a)",
      },
    },
  },
  plugins: [],
}
