import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  css: { postcss: {} }, // stop Vite from using the Tailwind config in the parent folder
  server: { port: 5180, strictPort: true },
  preview: { port: 5181, strictPort: true },
})
