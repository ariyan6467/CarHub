/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/Layout/**/*.{js,ts,jsx,tsx,mdx}", // Added Layout
        "./src/Auth/**/*.{js,ts,jsx,tsx,mdx}", // Added Auth
        "./src/Authantication/**/*.{js,ts,jsx,tsx,mdx}", // Added Authentication
    ],
    theme: {
        extend: {
            colors: {
                lux: {
                    black: '#050505',
                    charcoal: '#121212',
                    panel: '#1A1A1A',
                    gold: '#D4AF37',
                    golddim: '#8a7122',
                    border: '#2A2A2A'
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
            },
            animation: {
                'fade-in': 'fadeIn 0.8s ease-out forwards',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            }
        },
    },
    plugins: [],
};
