import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/3d-candy-collector-game/", // Ensures assets are loaded relatively (essential for GitHub Pages)
})
