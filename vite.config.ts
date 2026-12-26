import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        gallery: resolve(import.meta.dirname, 'ui-gallery/index.html'),
        journal: resolve(import.meta.dirname, 'blog/index.html'),
        documentation: resolve(import.meta.dirname, 'documentation/index.html')
      }
    }
  }
});
