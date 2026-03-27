/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors :{
            'appBase': {
              '50': '#ecf5ff',
              '100': '#dcedff',
              '200': '#c1dcff',
              '300': '#9bc5ff',
              '400': '#73a2ff',
              '500': '#537fff',
              '600': '#3456f7',
              '700': '#2743db',
              '800': '#233bb0',
              '900': '#253a8a',
              '950': '#0f1638',
              'black' : '#EFEFEF',
              'dark' : '#bdbdbd',
          },
      },
      scale: {
        '102': '1.02'
      }
    },
  },
  plugins: [],
}