
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// El proxy envía las llamadas /api a la API de Express (puerto 3000),
// así el navegador no necesita CORS y el código usa rutas relativas.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})
