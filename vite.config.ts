import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

// GitHub Pages serves project sites from /<repo>/, and CI sets VITE_BASE_PATH to that.
// The dev server and local builds use the root.
const base = process.env.VITE_BASE_PATH || '/';

/**
 * On Windows, starting to watch a file that another program is still writing fails with EBUSY,
 * and Vite 6 does not handle file-watcher errors, so the whole dev server exits. Log the error
 * and keep serving instead.
 */
function keepDevServerAlive(): Plugin {
  return {
    name: 'keep-dev-server-alive',
    apply: 'serve',
    configureServer(server) {
      server.watcher.on('error', (error) => {
        server.config.logger.warn(`File watcher error, dev server kept running: ${String(error)}`, {
          timestamp: true,
        });
      });
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), keepDevServerAlive()],
  server: {
    watch: {
      // Not part of the site: raw recordings, generated deliverables, docs, and the PDF build cache.
      ignored: ['**/materials/**', '**/deliverables/**', '**/docs/**', '**/portfolio-pdf/.cache/**'],
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    // Tailwind v4 runs through @tailwindcss/vite, so no PostCSS plugins are needed. Declaring
    // an empty inline config stops Vite from picking up a postcss.config from a parent folder.
    postcss: {},
  },
});
