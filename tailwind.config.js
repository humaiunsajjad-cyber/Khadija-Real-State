/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#1A1A1A", // Deep Charcoal
                secondary: "#D4AF37", // Gold
                accent: "#F9FAFB", // Light Gray
            },
            fontFamily: {
                serif: ['Playfair Display', 'serif'],
                sans: ['Lato', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
