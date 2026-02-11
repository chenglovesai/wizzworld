import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sunny:  { 50: '#FFFDE7', 100: '#FFF9C4', 200: '#FFF59D', 300: '#FFE082', 400: '#FFD54F', 500: '#FFD700', 600: '#FFC107', 700: '#FFA000', 800: '#FF8F00', 900: '#FF6F00' },
        money:  { 50: '#E8F5E9', 100: '#C8E6C9', 200: '#A5D6A7', 300: '#81C784', 400: '#66BB6A', 500: '#32CD32', 600: '#2E7D32', 700: '#1B5E20', 800: '#145214', 900: '#0D3B0D' },
        trust:  { 50: '#E8EAF6', 100: '#C5CAE9', 200: '#9FA8DA', 300: '#7986CB', 400: '#5C6BC0', 500: '#4169E1', 600: '#3949AB', 700: '#283593', 800: '#1A237E', 900: '#0D1259' },
        peach:  { 50: '#FFF3E0', 100: '#FFE0B2', 200: '#FFCC80', 300: '#FFB74D', 400: '#FFA726', 500: '#FF8C69', 600: '#F4511E', 700: '#E64A19', 800: '#BF360C', 900: '#8C2500' },
        lilac:  { 50: '#F3E5F5', 100: '#E1BEE7', 200: '#CE93D8', 300: '#BA68C8', 400: '#AB47BC', 500: '#9370DB', 600: '#7B1FA2', 700: '#6A1B9A', 800: '#4A148C', 900: '#38006B' },
        slate:  { 50: '#F8F9FA', 100: '#F0F0F0', 200: '#E0E0E0', 300: '#BDBDBD', 400: '#9E9E9E', 500: '#757575', 600: '#616161', 700: '#424242', 800: '#2D2D2D', 900: '#1A1A1A' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Fredoka', 'Nunito', 'sans-serif'],
        body: ['var(--font-inter)', 'Nunito', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 12px rgba(0,0,0,0.08)',
        'card-hover': '0 6px 24px rgba(0,0,0,0.12)',
        'glow-green': '0 0 20px rgba(50,205,50,0.25)',
        'glow-yellow': '0 0 20px rgba(255,215,0,0.3)',
        'glow-blue': '0 0 20px rgba(65,105,225,0.2)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'bounce-in': 'bounceIn 0.4s ease-out',
        'wiggle': 'wiggle 0.5s ease-in-out',
      },
      keyframes: {
        float: { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-6px)' } },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(10px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        bounceIn: { '0%': { transform: 'scale(0.9)', opacity: '0' }, '60%': { transform: 'scale(1.02)' }, '100%': { transform: 'scale(1)', opacity: '1' } },
        wiggle: { '0%, 100%': { transform: 'rotate(0deg)' }, '25%': { transform: 'rotate(-3deg)' }, '75%': { transform: 'rotate(3deg)' } },
      },
    },
  },
  plugins: [],
}
export default config
