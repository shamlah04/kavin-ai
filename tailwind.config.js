/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220, 90%, 56%)',
        secondary: 'hsl(340, 80%, 68%)',
        accent: 'hsl(45, 100%, 51%)',
      },
    },
  },
  plugins: [],
};
