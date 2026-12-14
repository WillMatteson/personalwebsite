import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: [
        './index.html',
        './writing/crossing-the-synthetic-data-chasm/index.html',
      ].map((entry) => fileURLToPath(new URL(entry, import.meta.url))),
    },
  }
})
