module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        neon: '#39ff14',
        cyber: '#7c3aed',
        accent: '#06b6d4',
      },
      boxShadow: {
        'neon-lg': '0 10px 30px rgba(57,255,20,0.12), 0 0 24px rgba(57,255,20,0.08)',
      }
    },
  },
  plugins: [],
}
