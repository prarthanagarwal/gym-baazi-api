/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            fontFamily: { sans: ['Archivo', 'sans-serif'] },
            colors: {
                red: '#DB2C27',
                blue: '#1C62D6',
                green: '#118549',
                purple: '#7A3FC4',
                yellow: '#FFC61A',
                ink: '#141518',
                chalk: '#F4F3EE',
                steel: '#C6CAD1',
                'steel-dark': '#8A909B',
                card: '#2B2D34',
                raised: '#41444E',
            },
        },
    },
    plugins: [],
};
