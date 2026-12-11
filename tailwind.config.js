export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#171716',
        quiet: '#6E6C66',
        sage: '#D7DECA',
        paper: '#EEEDE8',
        surface: '#F7F6F0',
        line: '#D1D0C8',
        ok: '#7DBA6A',
        warn: '#F0A24A',
        bad: '#D96A5D',
        pink: '#F46AA6',
        purple: '#8C6CF0',
        blue: '#63A7E4',
        green: '#61C76E',
      },
      fontFamily: {
        sans: ['Archivo', 'ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      borderRadius: { card: '22px' },
      maxWidth: { page: '1200px' },
    },
  },
  plugins: [],
}
