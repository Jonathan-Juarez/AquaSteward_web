import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Configuración de Vite con proxy para evitar problemas de CORS en desarrollo web.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://aquasteward.apps.isdapps.uk',
        changeOrigin: true,
        secure: false,
      },
      '/socket.io': {
        target: 'https://aquasteward.apps.isdapps.uk',
        ws: true,
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
