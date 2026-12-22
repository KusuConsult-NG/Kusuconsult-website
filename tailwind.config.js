/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./src/components/**/*.{ts,tsx}', './src/app/**/*.{ts,tsx}', './src/content/**/*.ts'],
    theme: {
        extend: {
            colors: {
                // Light surfaces
                page: '#FFFFFF',
                mist: '#F1F5F7',
                line: '#D9E1E6',
                ink: '#0D161D',
                muted: '#4F5F6B',
                // Dark surfaces: header, hero, footer
                night: { DEFAULT: '#0D161D', raised: '#15222C', line: '#2B3B47', muted: '#A5B4BF' },
                // From the KusuConsult logo. `deep` is the text-safe version on light surfaces.
                brand: { DEFAULT: '#1BA6E8', light: '#5CC3F2', deep: '#0A6A9C' },
                danger: '#B3261E',
            },
            fontFamily: { sans: ['var(--font-sans)', 'system-ui', 'sans-serif'] },
            maxWidth: { site: '80rem' },
            borderRadius: { control: '8px', panel: '20px' },
        },
    },
    plugins: [],
}
