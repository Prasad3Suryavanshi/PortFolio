import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import { THEME_STORAGE_KEY } from './src/theme.ts'

function inlineThemeKey(): Plugin {
  return {
    name: 'inline-theme-key',
    transformIndexHtml(html) {
      return html.replaceAll('%THEME_STORAGE_KEY%', THEME_STORAGE_KEY)
    },
  }
}

export default defineConfig({
  base: '/PortFolio/',
  plugins: [react(), tailwindcss(), inlineThemeKey()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
  },
})
