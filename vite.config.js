import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
 
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/college-api': {
        target: 'https://projectapi.gerasim.in/api/CollegeProject',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/college-api/, ''),
        headers: {
          'Origin': 'https://projectapi.gerasim.in',
          'Referer': 'https://projectapi.gerasim.in',
        }
      }
    }
  }
})