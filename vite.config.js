import { readFileSync } from 'node:fs';
import handlebars from 'vite-plugin-handlebars';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('./src/', import.meta.url));
const pages = ['index', 'about', 'experience', 'classroom', 'contact'];

export default {
  root: source,
  cacheDir: resolve(source, '../.vite-cache'),
  plugins: [
    handlebars({ partialDirectory: resolve(source, '_partials') }),
    {
      name: 'include-six-seasons-journal',
      generateBundle() {
        const fileName = 'docs/pdf/Six Seasons Journal.pdf';
        this.emitFile({ type: 'asset', fileName, source: readFileSync(resolve(source, fileName)) });
      },
    },
  ],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        assetFileNames(asset) {
          if (asset.names.includes('favicon.ico')) return 'favicon.ico';
          if (asset.names.includes('rahul-gupta-teaching-philosophy.png')) {
            return 'images/my_teaching_philosophy/[name][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
      input: Object.fromEntries(pages.map(page => [page, resolve(source, page + '.html')])),
    },
  },
};
