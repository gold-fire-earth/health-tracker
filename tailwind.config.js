/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#f4f2ea',
          card: '#fcfbf7',
          deep: '#ebe8dc',
        },
        ink: {
          DEFAULT: '#1b1b18',
          soft: '#5d6156',
          faint: '#8b8e80',
        },
        rule: {
          DEFAULT: '#d9d5c7',
          soft: '#e8e4d7',
        },
        seal: {
          DEFAULT: '#a6382c',
        },
      },
      fontFamily: {
        serif: ['"Songti SC"', '"Noto Serif CJK SC"', '"Source Han Serif SC"', 'Georgia', 'serif'],
        sans: ['-apple-system', 'BlinkMacSystemFont', '"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', 'sans-serif'],
        mono: ['"SF Mono"', 'ui-monospace', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
};
