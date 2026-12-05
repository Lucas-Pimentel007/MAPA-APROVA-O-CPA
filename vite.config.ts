import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {build as esbuild} from 'esbuild';
import fs from 'fs';
import path from 'path';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {pathToFileURL} from 'url';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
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
        },
      },
      // Pre-renders App into dist/index.html and inlines critical CSS
      // so visitors see the page immediately without waiting for JS/CSS roundtrips.
      {
        name: 'prerender-and-inline-css',
        apply: 'build',
        async closeBundle(error?: Error): Promise<void> {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const htmlPath = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(htmlPath)) {
            return;
          }

          const ssrBundlePath = path.resolve(distDir, '.ssr-app.mjs');
          try {
            await esbuild({
              entryPoints: [path.resolve(__dirname, 'src/App.tsx')],
              bundle: true,
              platform: 'node',
              format: 'esm',
              jsx: 'automatic',
              outfile: ssrBundlePath,
              external: [
                'react',
                'react-dom',
                'react-dom/server',
                'react/jsx-runtime',
                'react/jsx-dev-runtime',
              ],
              define: {
                'import.meta.env.DEV': 'false',
                'import.meta.env.PROD': 'true',
              },
            });

            const mod = await import(`${pathToFileURL(ssrBundlePath).href}?t=${Date.now()}`);
            const App = mod.default;
            const appHtml = renderToString(React.createElement(App));

            let html = fs.readFileSync(htmlPath, 'utf-8');
            html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

            // Inline the tiny CSS bundle to eliminate render-blocking stylesheet request
            html = html.replace(
              /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g,
              (match, href: string) => {
                const cssFile = path.resolve(distDir, href.replace(/^\//, ''));
                if (fs.existsSync(cssFile)) {
                  const cssContent = fs.readFileSync(cssFile, 'utf-8');
                  return `<style>${cssContent}</style>`;
                }
                return match;
              },
            );

            fs.writeFileSync(htmlPath, html, 'utf-8');
          } finally {
            if (fs.existsSync(ssrBundlePath)) {
              fs.unlinkSync(ssrBundlePath);
            }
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
