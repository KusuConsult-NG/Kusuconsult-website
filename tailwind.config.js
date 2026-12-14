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
                ink: {
                    DEFAULT: "#0F0F0D",
                    soft: "#1A1A17",
                },
                paper: {
                    DEFAULT: "#F4F2ED",
                    deep: "#EAE6DD",
                },
                line: "#D9D4C8",
                stone: "#6E6A61",
                // Taken from the KusuConsult logo.
                brand: {
                    DEFAULT: "#1BA6E8",
                    deep: "#0C75AE",
                    teal: "#4C9AA6",
                },
                primary: "#0C75AE",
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
