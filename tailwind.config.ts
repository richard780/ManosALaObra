import type { Config } from 'tailwindcss';

const config: Config = {
  theme: {
    extend: {
      colors: {
        mint: {
          50: '#F2FBF7',   // Fondo muy suave
          100: '#E1F7ED',  // Menta pastel para contenedores
          200: '#C4F0DC',  // Hover de elementos suaves
          400: '#4ADE80',  // Menta vibrante
          500: '#2DD4BF',  // Verde menta principal (Primary)
          600: '#10B981',  // Menta oscuro para estados activos
          950: '#064E3B',  // Texto oscuro de alto contraste
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      }
    },
  },
  plugins: [],
};
export default config;