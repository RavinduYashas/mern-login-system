// import { defineConfig } from 'vite' 
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  resolve: {
    alias: {
      'express': 'express-browserify',
      'http': 'stream-http',
      'https': 'https-browserify',
      'url': 'url',
      'path': 'path-browserify',
      'fs': 'browserify-fs'
    }
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        secure: false,
      },
    },
  },

  plugins: [
    react(),
    tailwindcss(), // Tailwind’s Vite plugin
  ],
})
