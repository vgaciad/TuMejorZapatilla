// Configuración de Vite: plugin de Tailwind y las 18 páginas de la web.
// Vite 8 usa build.rolldownOptions (en Vite 7 o anterior sería build.rollupOptions).
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Convierte una ruta relativa en absoluta desde la carpeta del proyecto
const page = (path) => resolve(import.meta.dirname, path)

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rolldownOptions: {
      input: {
        home: page('index.html'),
        zapatillasUrbanas: page('zapatillas-urbanas/index.html'),
        mejoresZapatillasUrbanas: page('zapatillas-urbanas/mejores-zapatillas-urbanas/index.html'),
        zapatillasBlancas: page('zapatillas-urbanas/zapatillas-blancas/index.html'),
        airForce1VsStanSmith: page('zapatillas-urbanas/air-force-1-vs-stan-smith/index.html'),
        zapatillasRunning: page('zapatillas-running/index.html'),
        mejoresZapatillasRunningPrincipiantes: page('zapatillas-running/mejores-zapatillas-running-principiantes/index.html'),
        zapatillasTrail: page('zapatillas-trail/index.html'),
        zapatillasCiclismo: page('zapatillas-ciclismo/index.html'),
        zapatillasMtb: page('zapatillas-ciclismo/zapatillas-mtb/index.html'),
        ofertas: page('ofertas/index.html'),
        guias: page('guias/index.html'),
        comoElegirTallaZapatillas: page('guias/como-elegir-talla-zapatillas/index.html'),
        comoLimpiarZapatillasBlancas: page('guias/como-limpiar-zapatillas-blancas/index.html'),
        diferenciasZapatillasRunningTrail: page('guias/diferencias-zapatillas-running-trail/index.html'),
        avisoLegal: page('aviso-legal/index.html'),
        politicaDePrivacidad: page('politica-de-privacidad/index.html'),
        politicaDeCookies: page('politica-de-cookies/index.html'),
      },
    },
  },
})
