import { defineConfig } from 'astro/config';

// Configuración de Astro con generación estática (SSG)
export default defineConfig({
  output: 'static',
  build: {
    format: 'directory',
  },
});
