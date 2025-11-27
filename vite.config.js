import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite config (ESM). Keep Node >=16 to avoid ESM/CJS issues.
export default defineConfig({
  plugins: [react()]
})
