/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",                   
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],

  daisyui: {
    themes: [
      "light",         
      "dark",          
      {
        mylight: {      
          primary: "#1e293b",
          accent: "#f97316",
          neutral: "#374151",
          "base-100": "#ffffff",
          "base-200": "#f3f4f6",
          "base-300": "#e5e7eb",
          "base-content": "#1e293b",
        },
      },
      {
        mydark: {       
          primary: "#e2e8f0",
          accent: "#f97316",
          neutral: "#1f2937",
          "base-100": "#0f172a",
          "base-200": "#1e293b",
          "base-300": "#0f172a",
          "base-content": "#e2e8f0",
        },
      },
    ],
    darkTheme: "mydark", 
    base: true,
    styled: true,
    utils: true,
    logs: false,
  },
};