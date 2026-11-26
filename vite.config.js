import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  cacheDir: join(tmpdir(), 'e2e-cyber-solutions-vite-cache'),
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('react-dom') || id.includes('/react/')) return 'react-vendor'
          if (id.includes('react-router')) return 'router-vendor'
          if (id.includes('react-helmet-async')) return 'seo-vendor'
          if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) return 'motion-vendor'
          if (id.includes('gsap')) return 'gsap-vendor'
          if (id.includes('react-hook-form') || id.includes('@hookform') || id.includes('zod')) return 'form-vendor'
          if (id.includes('lucide-react')) return 'icons-vendor'
          return undefined
        },
      },
    },
  },
})
