import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite' // ✅ Correct Vite plugin

export default defineConfig({
  plugins: [
    react(),
    tailwind() // ✅ Tailwind Vite plugin, not tailwindcss()
  ]
})
