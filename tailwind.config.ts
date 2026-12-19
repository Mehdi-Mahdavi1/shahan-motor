import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0F1B3D', 2: '#16294F', 3: '#0A1430', 4: '#22376B' },
        // gold: DEFAULT/d/l are the new flat palette; light/text/soft are kept for the admin panel
        gold: { DEFAULT: '#C98E10', d: '#B07F0D', l: '#E8B63A', light: '#F2C34E', text: '#8A5E0A', soft: '#FBF3DC' },
        ink: '#1B2338', muted: '#4B5468', line: '#D9DBDF', soft: '#F3F4F6', ph: '#E4E6EA', stage: '#EEF0F3',
      },
      fontFamily: { sans: ['var(--font-vazir)', 'Tahoma', 'sans-serif'] },
      transitionTimingFunction: { out: 'cubic-bezier(0.23,1,0.32,1)' },
    },
  },
  plugins: [],
};
export default config;
