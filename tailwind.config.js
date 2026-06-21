/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        coffee: '#4b2e1f',
        cream: '#f7efe3',
        leaf: '#2f6b3f',
        gold: '#c89b3c'
      }
    },
  },
  plugins: [],
}