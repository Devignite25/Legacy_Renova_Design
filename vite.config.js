import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
 export default defineConfig({
   plugins: [react()],
   // GitHub Pages deployment - update this when you get a custom domain
-  base: '/legacy_renova_design/',
+  base: '/Legacy_Renova_Design/',
   build: {
     outDir: 'dist',
     sourcemap: false,
     rollupOptions: {
       output: {
         manualChunks: {
           'react-vendor': ['react', 'react-dom', 'react-router-dom'],
         },
       },
     },
   },
 })

