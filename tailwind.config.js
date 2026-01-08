/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      fontFamily: {
        rubik: ["Rubik", "sans-serif"],
        sansatioBold: ["SansationBold", "san-serif"],
        sansationItalic: ["SansationItalic", "cursive"],
        sansationLight: ["SansationLight", "san-serif"],
        sansation: ["Sansation", "san-serif"],
      },
      // colors: {
      //   primaryDark: "#494C51",
      //   primaryGreen: "#1F8345",
      //   darkGreen: "#005E39",
      //   primarGray: "#8691A6",
      //   darkGray: "#67748E",
      //   offWhite: "#F1F1F1",
      //   primaryOrange: "#F47700",
      // },
    },
  },
  plugins: [],
};
