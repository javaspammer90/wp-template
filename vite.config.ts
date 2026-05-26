import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    // Generate manifest.json in outDir
    manifest: true,
    // Clear outdir on build
    emptyOutDir: true,
    rollupOptions: {
      // Input target is the index.html
      input: path.resolve(__dirname, 'index.html'),
    },
  },
  // Ensure assets are requested with dynamic relative base or matching WordPress template URI.
  // During production build, we want references to be relative or absolute to the theme directory.
  // Since we serve via PHP, setting base to '' or matching path works perfectly.
  base: process.env.NODE_ENV === 'production' 
    ? '/wp-content/themes/husada/dist/' 
    : '/',
})
