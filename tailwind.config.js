/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // Hover hanya aktif di perangkat yang punya pointer (mencegah hover "nyangkut" setelah disentuh di HP)
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        // Gelap: biru-hitam indigo
        night: {
          deep: '#07080d',
          DEFAULT: '#0b0d14',
          card: '#11141c',
          raised: '#1a1e28',
        },
        snow: '#eef0f5', // teks utama di gelap
        mist: '#a3a9b8', // teks sekunder di gelap
        dusk: '#7a8296', // teks redup di gelap
        // Terang: kain katun mentah
        cotton: {
          DEFAULT: '#f4f1ea',
          card: '#fdfbf7',
          raised: '#ebe6dc',
        },
        ink: {
          DEFAULT: '#1b1d24', // teks utama di terang
          2: '#575b66', // sekunder
          3: '#686c78', // redup
        },
        // Aksen: tembaga kancing
        copper: {
          DEFAULT: '#c98a52',
          deep: '#8f521d',
        },
        thread: '#cbbb96',
      },
      fontFamily: {
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        DEFAULT: '160ms',
      },
    },
  },
  plugins: [],
}
