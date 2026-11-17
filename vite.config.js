import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base` relativo permite publicar tanto na raiz de um domínio (Vercel/Netlify)
// quanto em um subcaminho (GitHub Pages: usuario.github.io/repositorio/).
export default defineConfig({
  plugins: [react()],
  base: './',
});
