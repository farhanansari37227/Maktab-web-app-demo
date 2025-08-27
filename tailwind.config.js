export default {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        islamic: {
          green: '#065f46',
          gold: '#d4af37',
          night: '#0b132b',
        }
      },
      boxShadow: { card: '0 8px 30px rgba(0,0,0,0.12)' },
      borderRadius: { xl2: '1.25rem' }
    },
  },
  plugins: [],
}