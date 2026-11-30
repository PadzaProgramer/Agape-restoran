import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    // "/" za sopstveni domen (agaperestoran.rs), "/Agape-restoran/" za GitHub Pages demo.
    base: process.env.VITE_BASE || '/',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          // GitHub Pages i drugi staticki hosting vracaju 404.html za nepoznate
          // putanje; ista aplikacija tu preuzme rutiranje (/proslave, /ketering...).
          const indexHtml = path.resolve(distDir, 'index.html');
          if (fs.existsSync(indexHtml)) {
            fs.copyFileSync(indexHtml, path.resolve(distDir, '404.html'));
          }
          // GitHub Pages: CNAME vezuje projekat za sopstveni domen.
          const cname = process.env.VITE_CNAME;
          if (cname) {
            fs.writeFileSync(path.resolve(distDir, 'CNAME'), `${cname}\n`);
          }
          // Demo verzija se ne sme indeksirati ni preko robots.txt.
          if (process.env.VITE_DEMO === 'true') {
            fs.writeFileSync(
              path.resolve(distDir, 'robots.txt'),
              'User-agent: *\nDisallow: /\n',
            );
            const sitemap = path.resolve(distDir, 'sitemap.xml');
            if (fs.existsSync(sitemap)) fs.rmSync(sitemap);
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
