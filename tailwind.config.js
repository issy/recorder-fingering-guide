/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        recorder: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a5a3',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#393531',
          900: '#33302d',
          wood: '#8B4513',
          'wood-light': '#A0521D',
          'wood-dark': '#65330F',
        },
        finger: {
          thumb: '#2D3748',   // darker - representing thumb
          index: '#EDF2F7',  // lighter fingers
          middle: '#EDF2F7',
          ring: '#EDF2F7',
          pinky: '#EDF2F7',
        }
      },
    },
  },
  plugins: [],
}
