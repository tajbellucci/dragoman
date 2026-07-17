import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  // Project Pages site is served from https://tajbellucci.github.io/dragoman/
  // Only apply the sub-path for production builds; dev stays at root.
  base: command === 'build' ? '/dragoman/' : '/',
  plugins: [react()],
  server: {
    port: Number(process.env.PORT) || 5174,
    fs: {
      // Folder name has spaces; dev server may be launched via the 8.3 short path
      allow: ['C:/OTHERF~1/dragoman', 'C:/Other fable projects/dragoman'],
    },
  },
}))
