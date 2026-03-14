import type { Config } from 'tailwindcss';

export default {
  content: ['./src/renderer/**/*.{ts,tsx,html}'],
  theme: {
    extend: {
      colors: {
        panel: '#0f172aee'
      }
    }
  },
  plugins: []
} satisfies Config;
