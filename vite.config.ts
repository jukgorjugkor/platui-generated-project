import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    proxy: {
      // Mengarahkan permintaan /api ke server PHP Anda
      '/api': {
        target: 'http://localhost/vocal-app', // Sesuaikan 'vocal-app' jika Anda menggunakan nama folder lain
        changeOrigin: true,
        secure: false,
      },
      // Mengarahkan permintaan /lovable-uploads ke server PHP Anda
      '/lovable-uploads': {
        target: 'http://localhost/vocal-app', // Sesuaikan 'vocal-app' jika Anda menggunakan nama folder lain
        changeOrigin: true,
        secure: false,
      }
    },
  },
})
