import { fileURLToPath } from 'node:url';
import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// babel-plugin-kuse-src.cjs stamps every JSX element with
// data-kuse-src="<file>:<line>:<col>" so a click in the Kuse preview
// editor maps back to source. @vitejs/plugin-react 6 has no babel option,
// so the plugin runs through @rolldown/plugin-babel before React's JSX
// transform. Keep this entry; add other plugins alongside it.
const kuseSrcPlugin = fileURLToPath(new URL('./babel-plugin-kuse-src.cjs', import.meta.url));

export default defineConfig({
  plugins: [
    babel({ include: /\.[jt]sx(?:$|\?)/, plugins: [kuseSrcPlugin] }),
    react(),
    tailwindcss(),
  ],
  build: {
    outDir: 'dist',
  },
});
