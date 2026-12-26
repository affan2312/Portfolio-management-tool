import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The build goes to docs/ so GitHub Pages can serve it straight from the main branch.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'docs' },
});
