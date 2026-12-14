import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  build: {
    // nada em dist/ além do index.html (fontes e imagens vão embutidas)
    copyPublicDir: false,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.spec.{ts,tsx}', 'scripts/**/*.spec.mjs'],
    // testes de UI no jsdom (o App renderiza o site inteiro) passam de 5s com a CPU disputada
    testTimeout: 15000,
  },
})
