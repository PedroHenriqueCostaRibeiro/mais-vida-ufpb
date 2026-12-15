import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { avisoSemJsWebPlugin } from './src/build/avisoSemJs'

// Dois builds:
// - web (padrão): dist/ em partes (chunks), com o docx e o confete carregados sob demanda;
// - arquivo único (`--mode arquivo-unico`): dist-arquivo/index.html autocontido, só para a entrega por WhatsApp.
// `base: './'` deixa as URLs relativas, para funcionar na Vercel e no subcaminho do GitHub Pages.
export default defineConfig(({ mode }) => {
  const arquivoUnico = mode === 'arquivo-unico'
  return {
    base: './',
    // o aviso sem JS do index.html é o da entrega por WhatsApp; no build web vira aviso de carregamento
    plugins: [react(), tailwindcss(), ...(arquivoUnico ? [viteSingleFile()] : [avisoSemJsWebPlugin()])],
    build: arquivoUnico
      ? { outDir: 'dist-arquivo', copyPublicDir: false }
      : { outDir: 'dist', manifest: true, copyPublicDir: false },
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      include: ['src/**/*.spec.{ts,tsx}', 'scripts/**/*.spec.mjs'],
      // testes de UI no jsdom (o App renderiza o site inteiro) passam de 5s com a CPU disputada
      testTimeout: 15000,
    },
  }
})
