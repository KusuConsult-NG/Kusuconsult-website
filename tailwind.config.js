/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Theme tokens are CSS variables (see globals.css) so the palette can change in one place.
                ink: {
                    DEFAULT: "rgb(var(--ink) / <alpha-value>)",
                },
                paper: {
                    DEFAULT: "rgb(var(--paper) / <alpha-value>)",
                    deep: "rgb(var(--paper-deep) / <alpha-value>)",
                },
                line: "rgb(var(--line) / <alpha-value>)",
                stone: "rgb(var(--stone) / <alpha-value>)",
                // Fixed tones for sections that are always dark.
                night: "#232220",
                cream: "#ECE8DF",
                // Taken from the KusuConsult logo.
                brand: {
                    DEFAULT: "#1BA6E8",
                    deep: "rgb(var(--brand-deep) / <alpha-value>)",
                    teal: "#4C9AA6",
                },
                primary: "rgb(var(--brand-deep) / <alpha-value>)",
            },
            fontFamily: {
                sans: ["var(--font-sans)", "system-ui", "sans-serif"],
                serif: ["var(--font-serif)", "Georgia", "serif"],
                mono: ["var(--font-mono)", "ui-monospace", "monospace"],
            },
            letterSpacing: {
                tightest: "-0.045em",
            },
            maxWidth: {
                site: "88rem",
            },
        },
    },
    plugins: [],
};
