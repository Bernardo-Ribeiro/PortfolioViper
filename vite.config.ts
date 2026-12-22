import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Base relativa garante funcionamento tanto em https://<user>.github.io/<repo>/ quanto em domínio próprio
  base: './',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-gsap': ['gsap', '@gsap/react', 'lenis'],
          'vendor-motion': ['motion', 'lucide-react'],
        },
      },
    },
  },
});
