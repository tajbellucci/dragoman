import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: Number(process.env.PORT) || 5174,
    fs: {
      // Folder name has spaces; dev server may be launched via the 8.3 short path
      allow: ['C:/OTHERF~1/dragoman', 'C:/Other fable projects/dragoman'],
    },
  },
})
