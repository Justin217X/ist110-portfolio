import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Configure the base path for deployments under a repository subdirectory.
  base: process.env.VITE_BASE_PATH || '/',
})
