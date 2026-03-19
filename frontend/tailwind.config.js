/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gov-blue': '#0B3D91',
        'gov-saffron': '#FF9933',
        'gov-green': '#138808',
      },
      spacing: {
        'gov-xs': '4px',
        'gov-sm': '8px',
        'gov-md': '12px',
        'gov-lg': '16px',
        'gov-xl': '24px',
        'gov-2xl': '32px',
        'gov-3xl': '48px',
      },
    },
  },
  plugins: [],
  corePlugins: {
    preflight: true,
  },
}
